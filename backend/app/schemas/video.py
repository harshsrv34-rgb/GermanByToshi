from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class VideoBase(BaseModel):
    title: str
    description: Optional[str] = None
    course_id: Optional[int] = None
    is_free: bool = False

class VideoCreate(VideoBase):
    pass

class Video(VideoBase):
    id: int
    cloudflare_video_id: str
    thumbnail_url: Optional[str]
    duration: Optional[int]
    is_published: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class VideoEmbedURL(BaseModel):
    video_id: int
    embed_url: str
    thumbnail_url: Optional[str]
