from fastapi import APIRouter, Depends, HTTPException, status
from typing import List
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.payment import PaymentCreate, PaymentVerify, PaymentResponse, SubscriptionPlan, PlanType
from services.payment_service import PaymentService
from core.auth import get_current_user

router = APIRouter(prefix="/api/payments", tags=["payments"])

def get_db():
    from server import db
    return db

@router.get("/plans")
async def get_subscription_plans():
    """Get available subscription plans"""
    plans = [
        SubscriptionPlan(
            id="monthly",
            name="Monthly Plan",
            plan_type=PlanType.MONTHLY,
            amount=150.0,
            duration_months=1,
            features=[
                "Unlimited Portfolio Creation",
                "All Templates Access",
                "Custom Domain Support",
                "Analytics Dashboard",
                "Email Support"
            ]
        ),
        SubscriptionPlan(
            id="half_yearly",
            name="Half Yearly Plan",
            plan_type=PlanType.HALF_YEARLY,
            amount=600.0,
            duration_months=6,
            features=[
                "Unlimited Portfolio Creation",
                "All Templates Access",
                "Custom Domain Support",
                "Analytics Dashboard",
                "Priority Email Support",
                "Advanced Customization"
            ],
            is_popular=True,
            discount_percentage=33.0
        ),
        SubscriptionPlan(
            id="yearly",
            name="Yearly Plan",
            plan_type=PlanType.YEARLY,
            amount=999.0,
            duration_months=12,
            features=[
                "Unlimited Portfolio Creation",
                "All Templates Access",
                "Custom Domain Support",
                "Analytics Dashboard",
                "Priority Email Support",
                "Advanced Customization",
                "White Label Solution",
                "API Access"
            ],
            discount_percentage=44.0
        )
    ]
    return {"plans": plans}

@router.post("/create-order")
async def create_payment_order(
    payment_data: PaymentCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Create payment order"""
    payment_service = PaymentService(db)
    return await payment_service.create_payment_order(current_user["user_id"], payment_data)

@router.post("/verify")
async def verify_payment(
    verify_data: PaymentVerify,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Verify payment and activate subscription"""
    payment_service = PaymentService(db)
    return await payment_service.verify_payment(current_user["user_id"], verify_data)

@router.get("/history", response_model=List[PaymentResponse])
async def get_payment_history(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get user payment history"""
    payment_service = PaymentService(db)
    return await payment_service.get_user_payments(current_user["user_id"])

@router.post("/cancel-subscription")
async def cancel_subscription(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Cancel user subscription"""
    payment_service = PaymentService(db)
    success = await payment_service.cancel_subscription(current_user["user_id"])
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Active subscription not found"
        )
    return {"message": "Subscription cancelled successfully"}