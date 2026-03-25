from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from datetime import datetime
from ..database import get_db
from ..models.progress import WorldProgress, QuizResult
from ..schemas.progress import WorldProgressResponse, WorldProgressUpdate, QuizResultCreate, QuizResultResponse
import uuid

router = APIRouter(prefix="/progress", tags=["progress"])


@router.get("/{profile_id}", response_model=list[WorldProgressResponse])
def get_full_progress(profile_id: str, db: Session = Depends(get_db)):
    return db.query(WorldProgress).filter(WorldProgress.profile_id == profile_id).all()


@router.get("/{profile_id}/{world_id}", response_model=WorldProgressResponse)
def get_world_progress(profile_id: str, world_id: int, db: Session = Depends(get_db)):
    progress = db.get(WorldProgress, (profile_id, world_id))
    if not progress:
        raise HTTPException(status_code=404, detail="Progress not found")
    return progress


@router.put("/{profile_id}/{world_id}", response_model=WorldProgressResponse)
def update_world_progress(
    profile_id: str,
    world_id: int,
    data: WorldProgressUpdate,
    db: Session = Depends(get_db),
):
    progress = db.get(WorldProgress, (profile_id, world_id))
    if not progress:
        progress = WorldProgress(profile_id=profile_id, world_id=world_id)
        db.add(progress)

    progress.stars = data.stars
    progress.completed_quizzes = data.completed_quizzes
    progress.unlocked = data.unlocked
    progress.last_played = datetime.utcnow()
    db.commit()
    db.refresh(progress)
    return progress


@router.post("/results", response_model=QuizResultResponse, status_code=201)
def save_quiz_result(data: QuizResultCreate, db: Session = Depends(get_db)):
    result = QuizResult(id=str(uuid.uuid4()), **data.model_dump())
    db.add(result)
    db.commit()
    db.refresh(result)
    return result
