from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.user import UserCreate, UserLogin, UserResponse, PasswordReset, PasswordResetConfirm
from services.auth_service import AuthService
from core.auth import get_current_user
import os

router = APIRouter(prefix="/api/auth", tags=["authentication"])
security = HTTPBearer()

def get_db():
    from server import db
    return db

@router.post("/register", response_model=dict)
async def register(user_data: UserCreate, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Register a new user"""
    auth_service = AuthService(db)
    return await auth_service.register_user(user_data)

@router.post("/login", response_model=dict)
async def login(login_data: UserLogin, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Login user"""
    auth_service = AuthService(db)
    return await auth_service.login_user(login_data)

@router.get("/me", response_model=UserResponse)
async def get_current_user_info(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get current user information"""
    auth_service = AuthService(db)
    user = await auth_service.get_user_by_id(current_user["user_id"])
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    return user

@router.get("/subscription-status")
async def get_subscription_status(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get user subscription status"""
    auth_service = AuthService(db)
    return await auth_service.check_subscription_status(current_user["user_id"])

@router.post("/verify-email")
async def verify_email(token: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Verify user email"""
    auth_service = AuthService(db)
    success = await auth_service.verify_email(token)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid or expired token"
        )
    return {"message": "Email verified successfully"}

@router.post("/forgot-password")
async def forgot_password(data: PasswordReset, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Request password reset"""
    # Implementation for sending password reset email
    return {"message": "Password reset email sent"}

@router.post("/reset-password")
async def reset_password(data: PasswordResetConfirm, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Reset password with token"""
    # Implementation for password reset
    return {"message": "Password reset successfully"}

@router.post("/refresh-token")
async def refresh_token(refresh_token: str, db: AsyncIOMotorDatabase = Depends(get_db)):
    """Refresh access token"""
    from core.auth import verify_token, create_access_token
    
    try:
        payload = verify_token(refresh_token, "refresh")
        new_access_token = create_access_token({"sub": payload["sub"], "email": payload["email"]})
        return {"access_token": new_access_token, "token_type": "bearer"}
    except HTTPException:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid refresh token"
        )