from datetime import datetime, timedelta
from typing import Optional
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.user import User, UserCreate, UserLogin, UserResponse, UserSubscription, SubscriptionStatus, SubscriptionPlan
from core.auth import verify_password, get_password_hash, create_access_token, create_refresh_token, create_email_verification_token
import uuid

class AuthService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db

    async def register_user(self, user_data: UserCreate) -> dict:
        """Register a new user"""
        # Check if user already exists
        existing_user = await self.db.users.find_one({"email": user_data.email})
        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Email already registered"
            )

        # Create user
        hashed_password = get_password_hash(user_data.password)
        user = User(
            email=user_data.email,
            password_hash=hashed_password,
            first_name=user_data.first_name,
            last_name=user_data.last_name,
            phone=user_data.phone,
            email_verification_token=create_email_verification_token(user_data.email)
        )

        # Insert user
        await self.db.users.insert_one(user.dict())

        # Create free trial subscription
        subscription = UserSubscription(
            user_id=user.id,
            plan=SubscriptionPlan.FREE,
            status=SubscriptionStatus.FREE_TRIAL,
            start_date=datetime.utcnow(),
            end_date=datetime.utcnow() + timedelta(days=3)
        )
        await self.db.subscriptions.insert_one(subscription.dict())

        # Generate tokens
        access_token = create_access_token({"sub": user.id, "email": user.email})
        refresh_token = create_refresh_token({"sub": user.id, "email": user.email})

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": UserResponse(**user.dict(), subscription=subscription).dict()
        }

    async def login_user(self, login_data: UserLogin) -> dict:
        """Login user"""
        user_doc = await self.db.users.find_one({"email": login_data.email})
        if not user_doc:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        user = User(**user_doc)
        if not verify_password(login_data.password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password"
            )

        if not user.is_active:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Account is deactivated"
            )

        # Update last login
        await self.db.users.update_one(
            {"id": user.id},
            {"$set": {"last_login": datetime.utcnow()}}
        )

        # Get user subscription
        subscription_doc = await self.db.subscriptions.find_one(
            {"user_id": user.id},
            sort=[("created_at", -1)]
        )
        subscription = UserSubscription(**subscription_doc) if subscription_doc else None

        # Generate tokens
        access_token = create_access_token({"sub": user.id, "email": user.email})
        refresh_token = create_refresh_token({"sub": user.id, "email": user.email})

        return {
            "access_token": access_token,
            "refresh_token": refresh_token,
            "token_type": "bearer",
            "user": UserResponse(**user.dict(), subscription=subscription).dict()
        }

    async def get_user_by_id(self, user_id: str) -> Optional[UserResponse]:
        """Get user by ID"""
        user_doc = await self.db.users.find_one({"id": user_id})
        if not user_doc:
            return None

        user = User(**user_doc)
        subscription_doc = await self.db.subscriptions.find_one(
            {"user_id": user_id},
            sort=[("created_at", -1)]
        )
        subscription = UserSubscription(**subscription_doc) if subscription_doc else None
        
        return UserResponse(**user.dict(), subscription=subscription)

    async def verify_email(self, token: str) -> bool:
        """Verify user email"""
        from core.auth import verify_email_verification_token
        try:
            email = verify_email_verification_token(token)
            result = await self.db.users.update_one(
                {"email": email},
                {"$set": {"is_email_verified": True, "email_verification_token": None}}
            )
            return result.modified_count > 0
        except Exception:
            return False

    async def check_subscription_status(self, user_id: str) -> dict:
        """Check user subscription status"""
        subscription_doc = await self.db.subscriptions.find_one(
            {"user_id": user_id},
            sort=[("created_at", -1)]
        )
        
        if not subscription_doc:
            return {"has_access": False, "days_remaining": 0, "plan": "none"}
        
        subscription = UserSubscription(**subscription_doc)
        now = datetime.utcnow()
        
        if subscription.end_date > now:
            days_remaining = (subscription.end_date - now).days
            return {
                "has_access": True,
                "days_remaining": days_remaining,
                "plan": subscription.plan,
                "status": subscription.status
            }
        else:
            # Update subscription status to expired
            await self.db.subscriptions.update_one(
                {"id": subscription.id},
                {"$set": {"status": SubscriptionStatus.EXPIRED}}
            )
            return {"has_access": False, "days_remaining": 0, "plan": subscription.plan}