"""
MINECRAFT EDU — FastAPI Backend Application
Handles REST APIs for Authentication, User Profiles, Game Scores, AI Companion Chat, Academic Worlds, and WebSockets.
"""

from fastapi import FastAPI, HTTPException, Depends, WebSocket, WebSocketDisconnect
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
import asyncio
import json
import os
from datetime import datetime

# Initialize FastAPI App
app = FastAPI(
    title="MINECRAFT EDU Backend API",
    description="AI-Powered Educational Gaming Metaverse Backend Server",
    version="1.0.0"
)

# CORS Middleware (Allows frontend development & production requests)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Pydantic Schemas
class LoginRequest(BaseModel):
    username: str
    password: Optional[str] = None
    stream: Optional[str] = "BTech"

class RegisterRequest(BaseModel):
    username: str
    email: Optional[str] = None
    password: Optional[str] = None
    stream: str = "BTech"
    character_class: Optional[str] = "the-architect"
    companion_id: Optional[str] = "kael"

class ScoreSubmitRequest(BaseModel):
    user_id: str
    game_id: str
    score: int
    xp_earned: int
    coins_earned: int
    passed: bool = True

class CompanionChatRequest(BaseModel):
    companion_id: str
    message: str
    api_key: Optional[str] = None

class WebSocketRoomManager:
    def __init__(self):
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, room_id: str, websocket: WebSocket):
        await websocket.accept()
        if room_id not in self.active_connections:
            self.active_connections[room_id] = []
        self.active_connections[room_id].append(websocket)

    def disconnect(self, room_id: str, websocket: WebSocket):
        if room_id in self.active_connections:
            self.active_connections[room_id].remove(websocket)
            if not self.active_connections[room_id]:
                del self.active_connections[room_id]

    async def broadcast(self, room_id: str, message: dict):
        if room_id in self.active_connections:
            for connection in self.active_connections[room_id]:
                try:
                    await connection.send_json(message)
                except Exception:
                    pass

ws_manager = WebSocketRoomManager()

# In-memory session store fallback
DEMO_USER_STORE: Dict[str, Any] = {
    "demo-quantum-001": {
        "id": "demo-quantum-001",
        "username": "QuantumScholar",
        "email": "scholar@nexora.edu",
        "stream": "BTech",
        "rank": "Silver",
        "level": 4,
        "xp": 1450,
        "xpToNextLevel": 2000,
        "nexCoins": 850,
        "characterClass": "the-architect",
        "companionId": "kael",
        "streakDays": 5,
        "completedMissions": ["ch1-m1"],
        "completedGames": ["code-combat"],
        "unlockedAchievements": ["first-mission", "python-prodigy"],
        "inventory": ["theme-synthwave-80", "frame-cyber-glitch"],
        "stats": {
            "totalStudyMinutes": 380,
            "questionsAnswered": 84,
            "accuracyPercent": 91.5,
            "codingChallengesSolved": 19,
            "pvpWins": 7,
            "pvpLosses": 2
        }
    }
}

# --- REST Endpoints ---

@app.get("/")
async def root():
    return {
        "platform": "MINECRAFT EDU METAVERSE",
        "tagline": "Learn. Build. Craft. Slay.",
        "status": "ONLINE",
        "timestamp": datetime.utcnow().isoformat(),
        "docs": "/docs"
    }

@app.get("/api/health")
async def health_check():
    return {
        "status": "healthy",
        "engine": "FastAPI",
        "metaverse_telemetry": "Active",
        "connected_sectors": 6
    }

@app.post("/api/auth/login")
async def login(req: LoginRequest):
    user = DEMO_USER_STORE.get("demo-quantum-001")
    return {
        "access_token": "nexora-jwt-token-demo-xyz",
        "token_type": "bearer",
        "user": user
    }

@app.post("/api/auth/register")
async def register(req: RegisterRequest):
    new_id = f"user-{int(datetime.utcnow().timestamp())}"
    new_user = {
        "id": new_id,
        "username": req.username,
        "email": req.email,
        "stream": req.stream,
        "rank": "Iron",
        "level": 1,
        "xp": 0,
        "xpToNextLevel": 500,
        "nexCoins": 500,
        "characterClass": req.character_class or "the-architect",
        "companionId": req.companion_id or "kael",
        "streakDays": 1,
        "completedMissions": [],
        "completedGames": [],
        "unlockedAchievements": [],
        "inventory": [],
        "stats": {
            "totalStudyMinutes": 0,
            "questionsAnswered": 0,
            "accuracyPercent": 100.0,
            "codingChallengesSolved": 0,
            "pvpWins": 0,
            "pvpLosses": 0
        }
    }
    DEMO_USER_STORE[new_id] = new_user
    return {
        "access_token": f"nexora-token-{new_id}",
        "token_type": "bearer",
        "user": new_user
    }

@app.get("/api/user/{user_id}")
async def get_user_profile(user_id: str):
    user = DEMO_USER_STORE.get(user_id) or DEMO_USER_STORE.get("demo-quantum-001")
    return user

@app.post("/api/games/submit-score")
async def submit_game_score(req: ScoreSubmitRequest):
    user = DEMO_USER_STORE.get(req.user_id)
    if user:
        user["xp"] += req.xp_earned
        user["nexCoins"] += req.coins_earned
        if req.game_id not in user["completedGames"]:
            user["completedGames"].append(req.game_id)
    return {
        "status": "success",
        "xp_awarded": req.xp_earned,
        "coins_awarded": req.coins_earned,
        "total_xp": user["xp"] if user else req.xp_earned
    }

@app.post("/api/companion/chat")
async def companion_chat(req: CompanionChatRequest):
    msg_lower = req.message.lower()
    companion_id = req.companion_id

    # Socratic AI Response Matrix
    if companion_id == "kael":
        if "python" in msg_lower or "code" in msg_lower:
            reply = "Telemetry received: In Python, remember that dictionary lookups operate on O(1) average time, but list searching is O(N). Always prefer hash maps for frequent key lookups!"
        elif "cyber" in msg_lower or "security" in msg_lower:
            reply = "Perimeter analysis: Ensure all SQL queries are prepared statements with parameter binding to prevent blind SQL injection vulnerabilities."
        else:
            reply = "Tactical focus engaged, Cadet! Break the problem down into base cases and recursive branches. What is your current invariant hypothesis?"
    elif companion_id == "lyra":
        if "stats" in msg_lower or "probability" in msg_lower:
            reply = "The probability distribution speaks: The p-value tells us the likelihood of our sample data occurring under the assumption that the Null Hypothesis holds true."
        else:
            reply = "A beautiful query. Every statistical anomaly in this universe reflects an underlying data distribution waiting to be unlocked."
    elif companion_id == "axel":
        reply = "Strategic leadership principle: Optimize your Customer Acquisition Cost (CAC) such that LTV is at least 3x CAC with a payback period under 12 months!"
    elif companion_id == "seraphina":
        reply = "Patience, scholar. Break your university syllabus into 3-day active recall intervals and test with spaced repetition flashcards."
    else:
        reply = "Systems compiling at maximum throughput! Clean software architecture always favors high cohesion and loose coupling."

    return {
        "companion_id": companion_id,
        "reply": reply,
        "timestamp": datetime.utcnow().isoformat()
    }

# --- WebSocket for Real-Time Multiplayer Arena ---

@app.websocket("/ws/arena/{room_id}")
async def websocket_arena(websocket: WebSocket, room_id: str):
    await ws_manager.connect(room_id, websocket)
    try:
        await ws_manager.broadcast(room_id, {
            "type": "USER_JOINED",
            "message": "A rival scholar entered the arena chamber.",
            "timestamp": datetime.utcnow().isoformat()
        })
        while True:
            data = await websocket.receive_text()
            payload = json.loads(data)
            await ws_manager.broadcast(room_id, payload)
    except WebSocketDisconnect:
        ws_manager.disconnect(room_id, websocket)
        await ws_manager.broadcast(room_id, {
            "type": "USER_LEFT",
            "message": "Opponent disconnected from arena."
        })
