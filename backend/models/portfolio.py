from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
import uuid

class PortfolioStatus(str, Enum):
    DRAFT = "draft"
    PUBLISHED = "published"
    ARCHIVED = "archived"

class PortfolioVisibility(str, Enum):
    PUBLIC = "public"
    PRIVATE = "private"
    PASSWORD_PROTECTED = "password_protected"

class BlockType(str, Enum):
    HEADER = "header"
    ABOUT = "about"
    EXPERIENCE = "experience"
    EDUCATION = "education"
    SKILLS = "skills"
    PROJECTS = "projects"
    CERTIFICATIONS = "certifications"
    TESTIMONIALS = "testimonials"
    CONTACT = "contact"
    GALLERY = "gallery"
    ACHIEVEMENTS = "achievements"
    SERVICES = "services"
    PRICING = "pricing"
    BLOG = "blog"
    CUSTOM = "custom"

class PortfolioBlock(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    type: BlockType
    title: str
    order: int
    is_visible: bool = True
    data: Dict[str, Any] = {}
    styling: Dict[str, Any] = {}

class Portfolio(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    user_id: str
    title: str
    slug: str
    template_id: str
    description: Optional[str] = None
    status: PortfolioStatus = PortfolioStatus.DRAFT
    visibility: PortfolioVisibility = PortfolioVisibility.PUBLIC
    password: Optional[str] = None
    blocks: List[PortfolioBlock] = []
    theme_settings: Dict[str, Any] = {}
    seo_settings: Dict[str, Any] = {}
    analytics: Dict[str, Any] = {}
    custom_domain: Optional[str] = None
    views_count: int = 0
    last_viewed: Optional[datetime] = None
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    published_at: Optional[datetime] = None

class PortfolioCreate(BaseModel):
    title: str
    template_id: str
    description: Optional[str] = None
    visibility: PortfolioVisibility = PortfolioVisibility.PUBLIC

class PortfolioUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    status: Optional[PortfolioStatus] = None
    visibility: Optional[PortfolioVisibility] = None
    password: Optional[str] = None
    blocks: Optional[List[PortfolioBlock]] = None
    theme_settings: Optional[Dict[str, Any]] = None
    seo_settings: Optional[Dict[str, Any]] = None

class PortfolioResponse(BaseModel):
    id: str
    user_id: str
    title: str
    slug: str
    template_id: str
    description: Optional[str]
    status: PortfolioStatus
    visibility: PortfolioVisibility
    blocks: List[PortfolioBlock]
    theme_settings: Dict[str, Any]
    views_count: int
    created_at: datetime
    updated_at: datetime
    published_at: Optional[datetime]

class PortfolioPublicView(BaseModel):
    id: str
    title: str
    description: Optional[str]
    blocks: List[PortfolioBlock]
    theme_settings: Dict[str, Any]
    template_id: str