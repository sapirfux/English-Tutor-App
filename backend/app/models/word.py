import uuid
from sqlalchemy import String, Integer, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from ..database import Base


class World(Base):
    __tablename__ = "worlds"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    name: Mapped[str] = mapped_column(String(100), nullable=False)
    theme: Mapped[str] = mapped_column(String(50))
    order_index: Mapped[int] = mapped_column(Integer, nullable=False)
    unlock_stars_required: Mapped[int] = mapped_column(Integer, default=0)
    icon: Mapped[str] = mapped_column(String(10), default="🌍")

    words: Mapped[list["Word"]] = relationship(back_populates="world")


class Word(Base):
    __tablename__ = "words"

    id: Mapped[str] = mapped_column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    world_id: Mapped[int] = mapped_column(Integer, ForeignKey("worlds.id"), nullable=False)
    english_word: Mapped[str] = mapped_column(String(200), nullable=False)
    hebrew_translation: Mapped[str] = mapped_column(String(200))
    image_url: Mapped[str] = mapped_column(String(500))
    audio_url: Mapped[str] = mapped_column(String(500))
    difficulty_level: Mapped[int] = mapped_column(Integer, default=1)
    category: Mapped[str] = mapped_column(String(50))

    world: Mapped["World"] = relationship(back_populates="words")
