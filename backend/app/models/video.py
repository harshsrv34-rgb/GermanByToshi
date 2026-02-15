from sqlalchemy import Column, Integer, String, Text, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.db.database import Base

class Video(Base):
    __tablename__ = "videos"
    
    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(Text)
    
    # Cloudflare Stream
    cloudflare_video_id = Column(String, unique=True, nullable=False)
    thumbnail_url = Column(String, nullable=True)
    duration = Column(Integer)  # in seconds
    
    # Course relationship
    course_id = Column(Integer, ForeignKey("courses.id"))
    order = Column(Integer, default=0)  # video sequence in course
    
    # Access control
    is_free = Column(Boolean, default=False)
    is_published = Column(Boolean, default=False)
    
    # Timestamps
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())
    
    def __repr__(self):
        return f"<Video {self.title}>"
