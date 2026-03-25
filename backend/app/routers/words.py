from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models.word import World, Word
from ..schemas.word import WorldResponse, WordResponse

router = APIRouter(tags=["words"])


@router.get("/worlds", response_model=list[WorldResponse])
def list_worlds(db: Session = Depends(get_db)):
    return db.query(World).order_by(World.order_index).all()


@router.get("/worlds/{world_id}/words", response_model=list[WordResponse])
def get_world_words(world_id: int, db: Session = Depends(get_db)):
    world = db.get(World, world_id)
    if not world:
        raise HTTPException(status_code=404, detail="World not found")
    return db.query(Word).filter(Word.world_id == world_id).all()


@router.get("/words/{word_id}", response_model=WordResponse)
def get_word(word_id: str, db: Session = Depends(get_db)):
    word = db.get(Word, word_id)
    if not word:
        raise HTTPException(status_code=404, detail="Word not found")
    return word
