from typing import List, Optional

from pydantic import BaseModel, Field


class SiteCreate(BaseModel):
    name: str
    description: Optional[str] = None


class SiteRead(SiteCreate):
    id: int


class SiteUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None


class PageCreate(BaseModel):
    title: str
    path: Optional[str] = None
    blocks: List[dict] = Field(default_factory=list)


class PageRead(PageCreate):
    id: int
    site_id: int


class PageUpdate(BaseModel):
    title: Optional[str] = None
    path: Optional[str] = None
    blocks: Optional[List[dict]] = None
