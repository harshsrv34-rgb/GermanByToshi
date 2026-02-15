from fastapi import APIRouter, UploadFile, File, Depends, HTTPException, Form
from sqlalchemy.orm import Session
import requests
from typing import Optional
from app.db.database import get_db
from app.core.config import settings
from app.models.video import Video
from app.schemas.video import Video as VideoSchema, VideoEmbedURL
from app.api.endpoints.users import get_current_user
from app.models.user import User

router = APIRouter()

@router.post("/upload", response_model=dict)
async def upload_video(
    file: UploadFile = File(...),
    title: str = Form(...),
    description: Optional[str] = Form(None),
    course_id: Optional[int] = Form(None),
    is_free: bool = Form(False),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Upload video to Cloudflare Stream (Admin only)"""
    
    # TODO: Add admin check
    # if not current_user.is_superuser:
    #     raise HTTPException(status_code=403, detail="Not authorized")
    
    # Cloudflare Stream API
    url = f"https://api.cloudflare.com/client/v4/accounts/{settings.CLOUDFLARE_ACCOUNT_ID}/stream"
    
    headers = {
        "Authorization": f"Bearer {settings.CLOUDFLARE_API_TOKEN}",
    }
    
    # Upload to Cloudflare
    try:
        files = {"file": (file.filename, file.file, file.content_type)}
        response = requests.post(url, headers=headers, files=files, timeout=300)
        
        if response.status_code != 200:
            raise HTTPException(
                status_code=400,
                detail=f"Cloudflare upload failed: {response.text}"
            )
        
        data = response.json()
        
        if not data.get("success"):
            raise HTTPException(status_code=400, detail="Upload failed")
        
        result = data["result"]
        video_id = result["uid"]
        
        # Save to database
        video = Video(
            title=title,
            description=description,
            cloudflare_video_id=video_id,
            course_id=course_id,
            thumbnail_url=result.get("thumbnail"),
            duration=result.get("duration", 0),
            is_free=is_free,
            is_published=True
        )
        
        db.add(video)
        db.commit()
        db.refresh(video)
        
        return {
            "success": True,
            "message": "Video uploaded successfully",
            "video": {
                "id": video.id,
                "title": video.title,
                "cloudflare_id": video_id,
                "thumbnail": video.thumbnail_url,
                "embed_url": f"https://customer-{settings.CLOUDFLARE_ACCOUNT_ID}.cloudflarestream.com/{video_id}/iframe"
            }
        }
        
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Upload error: {str(e)}")

@router.get("/list", response_model=list[VideoSchema])
def list_videos(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    """Get all published videos"""
    videos = db.query(Video).filter(
        Video.is_published == True
    ).offset(skip).limit(limit).all()
    
    return videos

@router.get("/{video_id}", response_model=VideoSchema)
def get_video(video_id: int, db: Session = Depends(get_db)):
    """Get single video details"""
    video = db.query(Video).filter(Video.id == video_id).first()
    
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")
    
    return video

@router.get("/{video_id}/embed", response_model=VideoEmbedURL)
def get_video_embed_url(
    video_id: int,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    """Get video embed URL (Protected - requires authentication)"""
    video = db.query(Video).filter(Video.id == video_id).first()
    
    if not video:
        raise HTTPException(status_code=404, detail="Video not found")
    
    # Check access rights
    if not video.is_free and current_user.membership_type == "free":
        raise HTTPException(
            status_code=403,
            detail="Premium membership required"
        )
    
    embed_url = f"https://customer-{settings.CLOUDFLARE_ACCOUNT_ID}.cloudflarestream.com/{video.cloudflare_video_id}/iframe"
    
    return {
        "video_id": video.id,
        "embed_url": embed_url,
        "thumbnail_url": video.thumbnail_url
    }
