from pydantic import BaseModel
from datetime import datetime


class WorldProgressResponse(BaseModel):
    profile_id: str
    world_id: int
    stars: int
    completed_quizzes: int
    unlocked: bool
    last_played: datetime | None

    model_config = {"from_attributes": True}


class WorldProgressUpdate(BaseModel):
    stars: int
    completed_quizzes: int
    unlocked: bool


class QuizResultCreate(BaseModel):
    profile_id: str
    world_id: int
    quiz_type: str
    score: int
    total: int
    stars_earned: int


class QuizResultResponse(QuizResultCreate):
    id: str
    played_at: datetime

    model_config = {"from_attributes": True}
