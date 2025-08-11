from typing import Dict, Any
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.payment import Payment, PaymentCreate, PaymentVerify, PaymentResponse, PaymentStatus, PlanType
from models.user import UserSubscription, SubscriptionStatus, SubscriptionPlan
from datetime import datetime, timedelta
import razorpay
import os
import hashlib
import hmac

class PaymentService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db
        self.razorpay_client = razorpay.Client(
            auth=(
                os.getenv("RAZORPAY_KEY_ID", "rzp_test_key"),
                os.getenv("RAZORPAY_KEY_SECRET", "rzp_test_secret")
            )
        )

    def get_plan_details(self, plan_type: PlanType) -> Dict[str, Any]:
        """Get plan details"""
        plans = {
            PlanType.MONTHLY: {
                "amount": 150,
                "duration_months": 1,
                "name": "Monthly Plan"
            },
            PlanType.HALF_YEARLY: {
                "amount": 600,
                "duration_months": 6,
                "name": "Half Yearly Plan"
            },
            PlanType.YEARLY: {
                "amount": 999,
                "duration_months": 12,
                "name": "Yearly Plan"
            }
        }
        return plans.get(plan_type)

    async def create_payment_order(self, user_id: str, payment_data: PaymentCreate) -> Dict[str, Any]:
        """Create Razorpay payment order"""
        plan_details = self.get_plan_details(payment_data.plan_type)
        if not plan_details:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Invalid plan type"
            )

        # Create Razorpay order
        order_data = {
            "amount": int(payment_data.amount * 100),  # Amount in paise
            "currency": payment_data.currency,
            "receipt": f"receipt_{user_id}_{datetime.utcnow().timestamp()}",
            "notes": {
                "user_id": user_id,
                "plan_type": payment_data.plan_type
            }
        }

        try:
            razorpay_order = self.razorpay_client.order.create(order_data)
        except Exception as e:
            raise HTTPException(
                status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
                detail=f"Failed to create payment order: {str(e)}"
            )

        # Create payment record
        payment = Payment(
            user_id=user_id,
            subscription_id="",  # Will be updated after successful payment
            razorpay_order_id=razorpay_order["id"],
            amount=payment_data.amount,
            currency=payment_data.currency,
            plan_type=payment_data.plan_type,
            payment_data=razorpay_order
        )

        await self.db.payments.insert_one(payment.dict())

        return {
            "payment_id": payment.id,
            "razorpay_order_id": razorpay_order["id"],
            "amount": payment_data.amount,
            "currency": payment_data.currency,
            "key": os.getenv("RAZORPAY_KEY_ID"),
            "plan_details": plan_details
        }

    async def verify_payment(self, user_id: str, verify_data: PaymentVerify) -> Dict[str, Any]:
        """Verify Razorpay payment"""
        # Find payment record
        payment_doc = await self.db.payments.find_one({
            "user_id": user_id,
            "razorpay_order_id": verify_data.razorpay_order_id
        })

        if not payment_doc:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Payment record not found"
            )

        payment = Payment(**payment_doc)

        # Verify signature
        if not self.verify_razorpay_signature(
            verify_data.razorpay_order_id,
            verify_data.razorpay_payment_id,
            verify_data.razorpay_signature
        ):
            # Update payment status to failed
            await self.db.payments.update_one(
                {"id": payment.id},
                {"$set": {
                    "status": PaymentStatus.FAILED,
                    "failure_reason": "Invalid signature",
                    "updated_at": datetime.utcnow()
                }}
            )
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Payment verification failed"
            )

        # Update payment status
        await self.db.payments.update_one(
            {"id": payment.id},
            {"$set": {
                "status": PaymentStatus.SUCCESS,
                "razorpay_payment_id": verify_data.razorpay_payment_id,
                "razorpay_signature": verify_data.razorpay_signature,
                "updated_at": datetime.utcnow()
            }}
        )

        # Create or update user subscription
        plan_details = self.get_plan_details(payment.plan_type)
        subscription = UserSubscription(
            user_id=user_id,
            plan=SubscriptionPlan(payment.plan_type.upper()),
            status=SubscriptionStatus.ACTIVE,
            start_date=datetime.utcnow(),
            end_date=datetime.utcnow() + timedelta(days=plan_details["duration_months"] * 30),
            payment_id=payment.id,
            amount=payment.amount,
            currency=payment.currency
        )

        await self.db.subscriptions.insert_one(subscription.dict())

        # Update payment with subscription ID
        await self.db.payments.update_one(
            {"id": payment.id},
            {"$set": {"subscription_id": subscription.id}}
        )

        return {
            "success": True,
            "subscription": subscription.dict(),
            "message": "Payment successful and subscription activated"
        }

    def verify_razorpay_signature(self, order_id: str, payment_id: str, signature: str) -> bool:
        """Verify Razorpay signature"""
        key_secret = os.getenv("RAZORPAY_KEY_SECRET", "")
        generated_signature = hmac.new(
            key_secret.encode(),
            f"{order_id}|{payment_id}".encode(),
            hashlib.sha256
        ).hexdigest()
        return generated_signature == signature

    async def get_user_payments(self, user_id: str) -> list[PaymentResponse]:
        """Get user payment history"""
        payments_cursor = self.db.payments.find({"user_id": user_id}).sort("created_at", -1)
        payments = []
        async for payment_doc in payments_cursor:
            payments.append(PaymentResponse(**payment_doc))
        return payments

    async def cancel_subscription(self, user_id: str) -> bool:
        """Cancel user subscription"""
        result = await self.db.subscriptions.update_one(
            {"user_id": user_id, "status": SubscriptionStatus.ACTIVE},
            {"$set": {
                "status": SubscriptionStatus.CANCELLED,
                "updated_at": datetime.utcnow()
            }}
        )
        return result.modified_count > 0