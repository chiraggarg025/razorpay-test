from __future__ import annotations
from typing import List, Optional

from pydantic import BaseModel, Field


class Site(BaseModel):
    id: int
    name: str
    description: Optional[str] = None


class Page(BaseModel):
    id: int
    site_id: int
    title: str
    path: Optional[str] = None
    blocks: List[dict] = Field(default_factory=list)
