"""
NEXORA UNIVERSE — Database Models
SQLAlchemy ORM schema for users, profiles, progress, worlds, subjects, questions, games, guilds, and transactions.
"""

from sqlalchemy import Column, Integer, String, Float, Boolean, DateTime, ForeignKey, Text, JSON
from sqlalchemy.orm import declarative_base, relationship
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id = Column(String(64), primary_key=True, index=True)
    username = Column(String(64), unique=True, index=True, nullable=False)
    email = Column(String(128), unique=True, index=True, nullable=True)
    hashed_password = Column(String(256), nullable=True)
    stream = Column(String(64), default="BTech")
    rank = Column(String(32), default="Silver")
    level = Column(Integer, default=1)
    xp = Column(Integer, default=0)
    nex_coins = Column(Integer, default=500)
    character_class = Column(String(64), default="the-architect")
    companion_id = Column(String(64), default="kael")
    difficulty = Column(String(32), default="Challenger")
    streak_days = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

    # Relationships
    progress = relationship("UserProgress", back_populates="user", cascade="all, delete-orphan")
    game_sessions = relationship("GameSession", back_populates="user", cascade="all, delete-orphan")


class UserProgress(Base):
    __tablename__ = "user_progress"

    id = Column(Integer, primary_key=True, autoincrement=True)
    user_id = Column(String(64), ForeignKey("users.id"), nullable=False, index=True)
    completed_missions = Column(JSON, default=list) # List of mission IDs
    completed_games = Column(JSON, default=list) # List of game IDs
    unlocked_achievements = Column(JSON, default=list)
    inventory = Column(JSON, default=list)
    equipped_outfit = Column(String(64), nullable=True)
    equipped_badge = Column(String(64), nullable=True)
    equipped_theme = Column(String(64), nullable=True)
    
    total_study_minutes = Column(Integer, default=0)
    questions_answered = Column(Integer, default=0)
    accuracy_percent = Column(Float, default=100.0)
    coding_challenges_solved = Column(Integer, default=0)
    pvp_wins = Column(Integer, default=0)
    pvp_losses = Column(Integer, default=0)

    user = relationship("User", back_populates="progress")


class AcademicWorldModel(Base):
    __tablename__ = "academic_worlds"

    id = Column(String(64), primary_key=True)
    name = Column(String(128), nullable=False)
    code = Column(String(32), nullable=False)
    theme = Column(String(128), nullable=False)
    tagline = Column(String(256))
    status = Column(String(32), default="active")
    banner_url = Column(String(512))
    accent_color = Column(String(32), default="#00E5FF")
    target_streams = Column(JSON, default=list)


class SubjectQuestion(Base):
    __tablename__ = "subject_questions"

    id = Column(Integer, primary_key=True, autoincrement=True)
    world_id = Column(String(64), index=True, nullable=False)
    subject = Column(String(128), index=True, nullable=False)
    topic = Column(String(128), nullable=True)
    question = Column(Text, nullable=False)
    options = Column(JSON, nullable=False) # List of 4 options
    correct_index = Column(Integer, nullable=False)
    explanation = Column(Text, nullable=False)
    difficulty = Column(String(32), default="Medium")


class GameSession(Base):
    __tablename__ = "game_sessions"

    id = Column(String(64), primary_key=True)
    user_id = Column(String(64), ForeignKey("users.id"), nullable=False, index=True)
    game_id = Column(String(64), index=True, nullable=False)
    score = Column(Integer, default=0)
    xp_earned = Column(Integer, default=0)
    coins_earned = Column(Integer, default=0)
    passed = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="game_sessions")


class Guild(Base):
    __tablename__ = "guilds"

    id = Column(String(64), primary_key=True)
    name = Column(String(128), unique=True, nullable=False)
    tagline = Column(String(256))
    leader_id = Column(String(64), nullable=False)
    color = Column(String(32), default="#00E5FF")
    total_xp = Column(Integer, default=0)
    member_count = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)
