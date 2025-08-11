from fastapi import APIRouter, Depends, HTTPException, status, Query
from typing import List, Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
from models.portfolio import PortfolioCreate, PortfolioUpdate, PortfolioResponse, PortfolioPublicView
from services.portfolio_service import PortfolioService
from core.auth import get_current_user

router = APIRouter(prefix="/api/portfolios", tags=["portfolios"])

def get_db():
    from server import db
    return db

@router.post("/", response_model=PortfolioResponse)
async def create_portfolio(
    portfolio_data: PortfolioCreate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Create a new portfolio"""
    portfolio_service = PortfolioService(db)
    return await portfolio_service.create_portfolio(current_user["user_id"], portfolio_data)

@router.get("/", response_model=List[PortfolioResponse])
async def get_user_portfolios(
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get all portfolios for current user"""
    portfolio_service = PortfolioService(db)
    return await portfolio_service.get_user_portfolios(current_user["user_id"])

@router.get("/{portfolio_id}", response_model=PortfolioResponse)
async def get_portfolio(
    portfolio_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get portfolio by ID"""
    portfolio_service = PortfolioService(db)
    portfolio = await portfolio_service.get_portfolio_by_id(portfolio_id, current_user["user_id"])
    if not portfolio:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Portfolio not found"
        )
    return portfolio

@router.put("/{portfolio_id}", response_model=PortfolioResponse)
async def update_portfolio(
    portfolio_id: str,
    update_data: PortfolioUpdate,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Update portfolio"""
    portfolio_service = PortfolioService(db)
    portfolio = await portfolio_service.update_portfolio(portfolio_id, current_user["user_id"], update_data)
    if not portfolio:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Portfolio not found"
        )
    return portfolio

@router.delete("/{portfolio_id}")
async def delete_portfolio(
    portfolio_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Delete portfolio"""
    portfolio_service = PortfolioService(db)
    success = await portfolio_service.delete_portfolio(portfolio_id, current_user["user_id"])
    if not success:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Portfolio not found"
        )
    return {"message": "Portfolio deleted successfully"}

@router.post("/{portfolio_id}/duplicate", response_model=PortfolioResponse)
async def duplicate_portfolio(
    portfolio_id: str,
    current_user: dict = Depends(get_current_user),
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Duplicate portfolio"""
    portfolio_service = PortfolioService(db)
    portfolio = await portfolio_service.duplicate_portfolio(portfolio_id, current_user["user_id"])
    if not portfolio:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Portfolio not found"
        )
    return portfolio

@router.get("/public/{slug}", response_model=PortfolioPublicView)
async def get_public_portfolio(
    slug: str,
    db: AsyncIOMotorDatabase = Depends(get_db)
):
    """Get public portfolio by slug"""
    portfolio_service = PortfolioService(db)
    portfolio = await portfolio_service.get_public_portfolio(slug)
    if not portfolio:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Portfolio not found"
        )
    return portfolio