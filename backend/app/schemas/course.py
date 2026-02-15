from typing import Optional, List
from pydantic import BaseModel
from datetime import datetime
from .video import Video

class CourseBase(BaseModel):
    title: str
    description: Optional[str] = None
    is_published: Optional[bool] = False

class CourseCreate(CourseBase):
    pass

class CourseUpdate(CourseBase):
    title: Optional[str] = None
    description: Optional[str] = None
    is_published: Optional[bool] = None

class CourseInDBBase(CourseBase):
    id: int
    instructor_id: int
    created_at: Optional[datetime] = None
    updated_at: Optional[datetime] = None
    videos: List[Video] = []

    class Config:
        from_attributes = True

class Course(CourseInDBBase):
    pass
