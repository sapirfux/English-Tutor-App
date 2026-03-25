"""
Run this script to populate the database with initial world and word data.
Usage: python -m app.seed.seed_data
"""
import uuid
from app.database import SessionLocal, engine, Base
from app.models.word import World, Word

Base.metadata.create_all(bind=engine)

WORLDS = [
    {"id": 1, "name": "Animals", "theme": "jungle", "order_index": 1, "unlock_stars_required": 0, "icon": "🦁"},
    {"id": 2, "name": "Colors & Shapes", "theme": "treasure", "order_index": 2, "unlock_stars_required": 6, "icon": "🌈"},
    {"id": 3, "name": "Food & Drinks", "theme": "treasure", "order_index": 3, "unlock_stars_required": 12, "icon": "🍎"},
]

WORDS = [
    # Animals (world 1)
    {"world_id": 1, "english_word": "Cat", "hebrew_translation": "חתול", "image_url": "/assets/images/words/cat.png", "audio_url": "/assets/audio/words/cat.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Dog", "hebrew_translation": "כלב", "image_url": "/assets/images/words/dog.png", "audio_url": "/assets/audio/words/dog.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Lion", "hebrew_translation": "אריה", "image_url": "/assets/images/words/lion.png", "audio_url": "/assets/audio/words/lion.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Bird", "hebrew_translation": "ציפור", "image_url": "/assets/images/words/bird.png", "audio_url": "/assets/audio/words/bird.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Fish", "hebrew_translation": "דג", "image_url": "/assets/images/words/fish.png", "audio_url": "/assets/audio/words/fish.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Elephant", "hebrew_translation": "פיל", "image_url": "/assets/images/words/elephant.png", "audio_url": "/assets/audio/words/elephant.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Rabbit", "hebrew_translation": "ארנב", "image_url": "/assets/images/words/rabbit.png", "audio_url": "/assets/audio/words/rabbit.mp3", "difficulty_level": 1, "category": "animals"},
    {"world_id": 1, "english_word": "Frog", "hebrew_translation": "צפרדע", "image_url": "/assets/images/words/frog.png", "audio_url": "/assets/audio/words/frog.mp3", "difficulty_level": 1, "category": "animals"},
    # Colors (world 2)
    {"world_id": 2, "english_word": "Red", "hebrew_translation": "אדום", "image_url": "/assets/images/words/red.png", "audio_url": "/assets/audio/words/red.mp3", "difficulty_level": 1, "category": "colors"},
    {"world_id": 2, "english_word": "Blue", "hebrew_translation": "כחול", "image_url": "/assets/images/words/blue.png", "audio_url": "/assets/audio/words/blue.mp3", "difficulty_level": 1, "category": "colors"},
    {"world_id": 2, "english_word": "Green", "hebrew_translation": "ירוק", "image_url": "/assets/images/words/green.png", "audio_url": "/assets/audio/words/green.mp3", "difficulty_level": 1, "category": "colors"},
    {"world_id": 2, "english_word": "Yellow", "hebrew_translation": "צהוב", "image_url": "/assets/images/words/yellow.png", "audio_url": "/assets/audio/words/yellow.mp3", "difficulty_level": 1, "category": "colors"},
    {"world_id": 2, "english_word": "Circle", "hebrew_translation": "עיגול", "image_url": "/assets/images/words/circle.png", "audio_url": "/assets/audio/words/circle.mp3", "difficulty_level": 1, "category": "shapes"},
    {"world_id": 2, "english_word": "Square", "hebrew_translation": "ריבוע", "image_url": "/assets/images/words/square.png", "audio_url": "/assets/audio/words/square.mp3", "difficulty_level": 1, "category": "shapes"},
    {"world_id": 2, "english_word": "Triangle", "hebrew_translation": "משולש", "image_url": "/assets/images/words/triangle.png", "audio_url": "/assets/audio/words/triangle.mp3", "difficulty_level": 1, "category": "shapes"},
    {"world_id": 2, "english_word": "Star", "hebrew_translation": "כוכב", "image_url": "/assets/images/words/star.png", "audio_url": "/assets/audio/words/star.mp3", "difficulty_level": 1, "category": "shapes"},
    # Food (world 3)
    {"world_id": 3, "english_word": "Apple", "hebrew_translation": "תפוח", "image_url": "/assets/images/words/apple.png", "audio_url": "/assets/audio/words/apple.mp3", "difficulty_level": 1, "category": "food"},
    {"world_id": 3, "english_word": "Banana", "hebrew_translation": "בננה", "image_url": "/assets/images/words/banana.png", "audio_url": "/assets/audio/words/banana.mp3", "difficulty_level": 1, "category": "food"},
    {"world_id": 3, "english_word": "Milk", "hebrew_translation": "חלב", "image_url": "/assets/images/words/milk.png", "audio_url": "/assets/audio/words/milk.mp3", "difficulty_level": 1, "category": "drinks"},
    {"world_id": 3, "english_word": "Bread", "hebrew_translation": "לחם", "image_url": "/assets/images/words/bread.png", "audio_url": "/assets/audio/words/bread.mp3", "difficulty_level": 1, "category": "food"},
    {"world_id": 3, "english_word": "Orange", "hebrew_translation": "תפוז", "image_url": "/assets/images/words/orange.png", "audio_url": "/assets/audio/words/orange.mp3", "difficulty_level": 1, "category": "food"},
    {"world_id": 3, "english_word": "Cake", "hebrew_translation": "עוגה", "image_url": "/assets/images/words/cake.png", "audio_url": "/assets/audio/words/cake.mp3", "difficulty_level": 1, "category": "food"},
    {"world_id": 3, "english_word": "Water", "hebrew_translation": "מים", "image_url": "/assets/images/words/water.png", "audio_url": "/assets/audio/words/water.mp3", "difficulty_level": 1, "category": "drinks"},
    {"world_id": 3, "english_word": "Pizza", "hebrew_translation": "פיצה", "image_url": "/assets/images/words/pizza.png", "audio_url": "/assets/audio/words/pizza.mp3", "difficulty_level": 1, "category": "food"},
]


def seed():
    db = SessionLocal()
    try:
        if db.query(World).count() > 0:
            print("Database already seeded.")
            return

        for w in WORLDS:
            db.add(World(**w))

        for word_data in WORDS:
            db.add(Word(id=str(uuid.uuid4()), **word_data))

        db.commit()
        print(f"Seeded {len(WORLDS)} worlds and {len(WORDS)} words.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
