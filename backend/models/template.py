from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime
from enum import Enum
import uuid

class TemplateCategory(str, Enum):
    BUSINESS = "business"
    CREATIVE = "creative"
    MEDICAL = "medical"
    EDUCATION = "education"
    TECHNOLOGY = "technology"
    LEGAL = "legal"
    FINANCE = "finance"
    ENTERTAINMENT = "entertainment"
    SPORTS = "sports"
    CONSULTING = "consulting"
    FREELANCER = "freelancer"
    STUDENT = "student"
    GENERAL = "general"

class TemplateDifficulty(str, Enum):
    BEGINNER = "beginner"
    INTERMEDIATE = "intermediate"
    ADVANCED = "advanced"

class TemplateBlock(BaseModel):
    type: str
    title: str
    order: int
    is_required: bool = False
    default_data: Dict[str, Any] = {}
    styling: Dict[str, Any] = {}
    validation_rules: Dict[str, Any] = {}

class Template(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    title: str
    description: str
    category: TemplateCategory
    difficulty: TemplateDifficulty
    preview_image: str
    thumbnail: str
    demo_url: Optional[str] = None
    blocks: List[TemplateBlock] = []
    default_theme_settings: Dict[str, Any] = {}
    styling: Dict[str, Any] = {}
    is_premium: bool = False
    is_active: bool = True
    usage_count: int = 0
    rating: float = 0.0
    tags: List[str] = []
    author: str = "System"
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class TemplateCreate(BaseModel):
    name: str
    title: str
    description: str
    category: TemplateCategory
    difficulty: TemplateDifficulty
    preview_image: str
    thumbnail: str
    demo_url: Optional[str] = None
    blocks: List[TemplateBlock] = []
    default_theme_settings: Dict[str, Any] = {}
    styling: Dict[str, Any] = {}
    is_premium: bool = False
    tags: List[str] = []

class TemplateUpdate(BaseModel):
    name: Optional[str] = None
    title: Optional[str] = None
    description: Optional[str] = None
    category: Optional[TemplateCategory] = None
    difficulty: Optional[TemplateDifficulty] = None
    preview_image: Optional[str] = None
    thumbnail: Optional[str] = None
    demo_url: Optional[str] = None
    blocks: Optional[List[TemplateBlock]] = None
    default_theme_settings: Optional[Dict[str, Any]] = None
    styling: Optional[Dict[str, Any]] = None
    is_premium: Optional[bool] = None
    is_active: Optional[bool] = None
    tags: Optional[List[str]] = None

class TemplateResponse(BaseModel):
    id: str
    name: str
    title: str
    description: str
    category: TemplateCategory
    difficulty: TemplateDifficulty
    preview_image: str
    thumbnail: str
    demo_url: Optional[str]
    blocks: List[TemplateBlock]
    default_theme_settings: Dict[str, Any]
    styling: Dict[str, Any]
    is_premium: bool
    is_active: bool
    usage_count: int
    rating: float
    tags: List[str]
    created_at: datetime