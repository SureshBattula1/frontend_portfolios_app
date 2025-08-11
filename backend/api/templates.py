from fastapi import APIRouter, Depends, HTTPException, status, Query
from typing import List, Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.template import TemplateCreate, TemplateUpdate, TemplateResponse, TemplateCategory
from services.template_service import TemplateService
from core.auth import get_current_user, get_current_admin_user

router = APIRouter(prefix="/api/templates", tags=["templates"])

def get_db():
    from server import db
    return db

@router.get("/", response_model=List[TemplateResponse])
async def get_templates(
    category: Optional[TemplateCategory] = Query(None),
    is_premium: Optional[bool] = Query(None),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get all templates with optional filters"""
    template_service = TemplateService(db)
    return await template_service.get_all_templates(category=category, is_premium=is_premium)

@router.get("/popular", response_model=List[TemplateResponse])
async def get_popular_templates(
    limit: int = Query(10, le=50),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get popular templates"""
    template_service = TemplateService(db)
    return await template_service.get_popular_templates(limit=limit)

@router.get("/category/{category}", response_model=List[TemplateResponse])
async def get_templates_by_category(
    category: TemplateCategory,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get templates by category"""
    template_service = TemplateService(db)
    return await template_service.get_templates_by_category(category)

@router.get("/search", response_model=List[TemplateResponse])
async def search_templates(
    q: str = Query(..., min_length=1),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Search templates"""
    template_service = TemplateService(db)
    return await template_service.search_templates(q)

@router.get("/{template_id}", response_model=TemplateResponse)
async def get_template(
    template_id: str,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get template by ID"""
    template_service = TemplateService(db)
    template = await template_service.get_template_by_id(template_id)
    if not template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Template not found"
        )
    return template

# Admin routes
@router.post("/", response_model=TemplateResponse)
async def create_template(
    template_data: TemplateCreate,
    current_user: dict = Depends(get_current_admin_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Create a new template (Admin only)"""
    template_service = TemplateService(db)
    return await template_service.create_template(template_data)

@router.put("/{template_id}", response_model=TemplateResponse)
async def update_template(
    template_id: str,
    update_data: TemplateUpdate,
    current_user: dict = Depends(get_current_admin_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Update template (Admin only)"""
    template_service = TemplateService(db)
    template = await template_service.update_template(template_id, update_data)
    if not template:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Template not found"
        )
    return template

@router.delete("/{template_id}")
async def delete_template(
    template_id: str,
    current_user: dict = Depends(get_current_admin_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Delete template (Admin only)"""
    template_service = TemplateService(db)
    success = await template_service.delete_template(template_id)
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Template not found"
        )
    return {"message": "Template deleted successfully"}