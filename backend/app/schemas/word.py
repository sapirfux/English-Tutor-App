from pydantic import BaseModel


class WorldResponse(BaseModel):
    id: int
    name: str
    theme: str
    order_index: int
    unlock_stars_required: int
    icon: str

    model_config = {"from_attributes": True}


class WordResponse(BaseModel):
    id: str
    world_id: int
    english_word: str
    hebrew_translation: str
    image_url: str
    audio_url: str
    difficulty_level: int
    category: str

    model_config = {"from_attributes": True}
