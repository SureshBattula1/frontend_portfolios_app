from typing import List, Optional
from fastapi import HTTPException, status
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.template import Template, TemplateCreate, TemplateUpdate, TemplateResponse, TemplateCategory
from datetime import datetime

class TemplateService:
    def __init__(self, db: AsyncIOMotorDatabase):
        self.db = db

    async def create_template(self, template_data: TemplateCreate) -> TemplateResponse:
        """Create a new template"""
        template = Template(**template_data.dict())
        await self.db.templates.insert_one(template.dict())
        return TemplateResponse(**template.dict())

    async def get_all_templates(self, 
                              category: Optional[TemplateCategory] = None,
                              is_premium: Optional[bool] = None,
                              is_active: bool = True) -> List[TemplateResponse]:
        """Get all templates with optional filters"""
        filter_dict = {"is_active": is_active}
        
        if category:
            filter_dict["category"] = category
        if is_premium is not None:
            filter_dict["is_premium"] = is_premium

        templates_cursor = self.db.templates.find(filter_dict).sort("created_at", -1)
        templates = []
        async for template_doc in templates_cursor:
            templates.append(TemplateResponse(**template_doc))
        return templates

    async def get_template_by_id(self, template_id: str) -> Optional[TemplateResponse]:
        """Get template by ID"""
        template_doc = await self.db.templates.find_one({"id": template_id})
        if not template_doc:
            return None
        return TemplateResponse(**template_doc)

    async def update_template(self, template_id: str, update_data: TemplateUpdate) -> Optional[TemplateResponse]:
        """Update template"""
        update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
        update_dict["updated_at"] = datetime.utcnow()

        result = await self.db.templates.update_one(
            {"id": template_id},
            {"$set": update_dict}
        )

        if result.modified_count == 0:
            return None

        template_doc = await self.db.templates.find_one({"id": template_id})
        return TemplateResponse(**template_doc)

    async def delete_template(self, template_id: str) -> bool:
        """Delete template"""
        # Check if template is being used
        portfolio_count = await self.db.portfolios.count_documents({"template_id": template_id})
        if portfolio_count > 0:
            raise HTTPException(
                status_code=status.HTTP_400_BAD_REQUEST,
                detail="Cannot delete template that is currently in use"
            )

        result = await self.db.templates.delete_one({"id": template_id})
        return result.deleted_count > 0

    async def get_popular_templates(self, limit: int = 10) -> List[TemplateResponse]:
        """Get popular templates based on usage count"""
        templates_cursor = self.db.templates.find(
            {"is_active": True}
        ).sort("usage_count", -1).limit(limit)
        
        templates = []
        async for template_doc in templates_cursor:
            templates.append(TemplateResponse(**template_doc))
        return templates

    async def get_templates_by_category(self, category: TemplateCategory) -> List[TemplateResponse]:
        """Get templates by category"""
        templates_cursor = self.db.templates.find({
            "category": category,
            "is_active": True
        }).sort("created_at", -1)
        
        templates = []
        async for template_doc in templates_cursor:
            templates.append(TemplateResponse(**template_doc))
        return templates

    async def search_templates(self, query: str) -> List[TemplateResponse]:
        """Search templates by name, title, or tags"""
        search_filter = {
            "$and": [
                {"is_active": True},
                {
                    "$or": [
                        {"name": {"$regex": query, "$options": "i"}},
                        {"title": {"$regex": query, "$options": "i"}},
                        {"description": {"$regex": query, "$options": "i"}},
                        {"tags": {"$in": [query]}}
                    ]
                }
            ]
        }
        
        templates_cursor = self.db.templates.find(search_filter).sort("usage_count", -1)
        templates = []
        async for template_doc in templates_cursor:
            templates.append(TemplateResponse(**template_doc))
        return templates