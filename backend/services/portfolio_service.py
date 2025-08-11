from typing import List, Optional
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.portfolio import Portfolio, PortfolioCreate, PortfolioUpdate, PortfolioResponse, PortfolioPublicView, PortfolioStatus
from datetime import datetime
import re

class PortfolioService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db

    def generate_slug(self, title: str, user_id: str) -> str:
        """Generate unique slug for portfolio"""
        base_slug = re.sub(r'[^a-zA-Z0-9\s]', '', title.lower())
        base_slug = re.sub(r'\s+', '-', base_slug.strip())
        return f"{base_slug}-{user_id[:8]}"

    async def create_portfolio(self, user_id: str, portfolio_data: PortfolioCreate) -> PortfolioResponse:
        """Create a new portfolio"""
        # Check if user has access
        auth_service = self.get_auth_service()
        access_status = await auth_service.check_subscription_status(user_id)
        if not access_status["has_access"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Subscription expired. Please upgrade to create portfolios."
            )

        # Get template
        template_doc = await self.db.templates.find_one({"id": portfolio_data.template_id})
        if not template_doc:
            raise HTTPException(
                status_code=status.HTTP_404_NOT_FOUND,
                detail="Template not found"
            )

        # Generate slug
        slug = self.generate_slug(portfolio_data.title, user_id)

        # Create portfolio with template blocks
        portfolio = Portfolio(
            user_id=user_id,
            title=portfolio_data.title,
            slug=slug,
            template_id=portfolio_data.template_id,
            description=portfolio_data.description,
            visibility=portfolio_data.visibility,
            blocks=template_doc.get("blocks", []),
            theme_settings=template_doc.get("default_theme_settings", {})
        )

        await self.db.portfolios.insert_one(portfolio.dict())
        
        # Update template usage count
        await self.db.templates.update_one(
            {"id": portfolio_data.template_id},
            {"$inc": {"usage_count": 1}}
        )

        return PortfolioResponse(**portfolio.dict())

    async def get_user_portfolios(self, user_id: str) -> List[PortfolioResponse]:
        """Get all portfolios for a user"""
        portfolios_cursor = self.db.portfolios.find({"user_id": user_id})
        portfolios = []
        async for portfolio_doc in portfolios_cursor:
            portfolios.append(PortfolioResponse(**portfolio_doc))
        return portfolios

    async def get_portfolio_by_id(self, portfolio_id: str, user_id: str) -> Optional[PortfolioResponse]:
        """Get portfolio by ID for the owner"""
        portfolio_doc = await self.db.portfolios.find_one({
            "id": portfolio_id,
            "user_id": user_id
        })
        if not portfolio_doc:
            return None
        return PortfolioResponse(**portfolio_doc)

    async def get_public_portfolio(self, slug: str) -> Optional[PortfolioPublicView]:
        """Get public portfolio by slug"""
        portfolio_doc = await self.db.portfolios.find_one({
            "slug": slug,
            "status": PortfolioStatus.PUBLISHED,
            "visibility": "public"
        })
        
        if not portfolio_doc:
            return None

        # Update view count
        await self.db.portfolios.update_one(
            {"id": portfolio_doc["id"]},
            {
                "$inc": {"views_count": 1},
                "$set": {"last_viewed": datetime.utcnow()}
            }
        )

        return PortfolioPublicView(**portfolio_doc)

    async def update_portfolio(self, portfolio_id: str, user_id: str, update_data: PortfolioUpdate) -> Optional[PortfolioResponse]:
        """Update portfolio"""
        # Check if user has access
        auth_service = self.get_auth_service()
        access_status = await auth_service.check_subscription_status(user_id)
        if not access_status["has_access"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Subscription expired. Please upgrade to edit portfolios."
            )

        update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
        update_dict["updated_at"] = datetime.utcnow()
        
        if update_data.status == PortfolioStatus.PUBLISHED and "published_at" not in update_dict:
            update_dict["published_at"] = datetime.utcnow()

        result = await self.db.portfolios.update_one(
            {"id": portfolio_id, "user_id": user_id},
            {"$set": update_dict}
        )

        if result.modified_count == 0:
            return None

        portfolio_doc = await self.db.portfolios.find_one({
            "id": portfolio_id,
            "user_id": user_id
        })
        return PortfolioResponse(**portfolio_doc)

    async def delete_portfolio(self, portfolio_id: str, user_id: str) -> bool:
        """Delete portfolio"""
        result = await self.db.portfolios.delete_one({
            "id": portfolio_id,
            "user_id": user_id
        })
        return result.deleted_count > 0

    async def duplicate_portfolio(self, portfolio_id: str, user_id: str) -> Optional[PortfolioResponse]:
        """Duplicate an existing portfolio"""
        # Check if user has access
        auth_service = self.get_auth_service()
        access_status = await auth_service.check_subscription_status(user_id)
        if not access_status["has_access"]:
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail="Subscription expired. Please upgrade to duplicate portfolios."
            )

        original_doc = await self.db.portfolios.find_one({
            "id": portfolio_id,
            "user_id": user_id
        })
        
        if not original_doc:
            return None

        # Create new portfolio
        original = Portfolio(**original_doc)
        new_portfolio = Portfolio(
            user_id=user_id,
            title=f"{original.title} (Copy)",
            slug=self.generate_slug(f"{original.title} Copy", user_id),
            template_id=original.template_id,
            description=original.description,
            blocks=original.blocks,
            theme_settings=original.theme_settings,
            status=PortfolioStatus.DRAFT
        )

        await self.db.portfolios.insert_one(new_portfolio.dict())
        return PortfolioResponse(**new_portfolio.dict())

    def get_auth_service(self):
        """Get auth service instance - you might want to inject this properly"""
        from services.auth_service import AuthService
        return AuthService(self.db)