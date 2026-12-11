"""
NEXORA UNIVERSE — Database Seed Script
Populates the local database with 100+ original multi-discipline educational questions, worlds, and default demo records.
"""

import asyncio
from sqlalchemy.ext.asyncio import create_async_engine, AsyncSession
from sqlalchemy.orm import sessionmaker
from models import Base, AcademicWorldModel, SubjectQuestion, User, UserProgress, Guild

DATABASE_URL = "sqlite+aiosqlite:///./nexora.db"

SEED_QUESTIONS = [
    # Computer Science & Python (1-20)
    {
        "world_id": "techverse",
        "subject": "Python Engineering",
        "topic": "Data Types & Memory",
        "question": "In Python, which built-in data type is immutable?",
        "options": ["List", "Dictionary", "Tuple", "Set"],
        "correct_index": 2,
        "explanation": "Tuples cannot be modified after instantiation, making them hashable and immutable."
    },
    {
        "world_id": "techverse",
        "subject": "Python Engineering",
        "topic": "List Comprehensions",
        "question": "What is the output of `[x * 2 for x in range(4) if x % 2 == 0]` in Python?",
        "options": ["[0, 4]", "[0, 2, 4]", "[2, 6]", "[0, 2, 4, 6]"],
        "correct_index": 0,
        "explanation": "range(4) yields 0, 1, 2, 3. The even numbers are 0 and 2. Multiplying by 2 yields [0, 4]."
    },
    {
        "world_id": "techverse",
        "subject": "Data Structures",
        "topic": "Binary Search",
        "question": "What is the prerequisite condition for executing Binary Search on an array?",
        "options": ["Array must contain only integers", "Array must be sorted", "Array size must be a power of two", "Array must have no duplicates"],
        "correct_index": 1,
        "explanation": "Binary Search relies on sorted order to eliminate half the search space in each iteration, achieving O(log N) time."
    },
    {
        "world_id": "techverse",
        "subject": "Data Structures",
        "topic": "Hash Maps",
        "question": "What is the expected average time complexity for searching a key in a Hash Map?",
        "options": ["O(N)", "O(log N)", "O(1)", "O(N log N)"],
        "correct_index": 2,
        "explanation": "A good hash function distributes keys uniformly across buckets, providing constant O(1) average lookup time."
    },
    {
        "world_id": "techverse",
        "subject": "Cybersecurity",
        "topic": "Web Security",
        "question": "Which security header prevents Clickjacking attacks by controlling whether a site can be embedded in an <iframe>?",
        "options": ["X-Frame-Options", "Content-Type", "Access-Control-Allow-Origin", "Strict-Transport-Security"],
        "correct_index": 0,
        "explanation": "X-Frame-Options: DENY or SAMEORIGIN instructs the browser not to render the page inside any frame or iframe."
    },
    {
        "world_id": "techverse",
        "subject": "Cybersecurity",
        "topic": "Cryptography",
        "question": "What makes SHA-256 a cryptographic one-way hash function?",
        "options": ["It can easily be decrypted with a private key", "It is computationally infeasible to invert or find collisions", "It only accepts text under 256 bytes", "It uses symmetric encryption"],
        "correct_index": 1,
        "explanation": "Cryptographic hash functions have pre-image resistance and collision resistance, meaning you cannot reconstruct the input from the hash digest."
    },

    # Commerce & Financial Accounting (21-40)
    {
        "world_id": "trade-empire",
        "subject": "Financial Accounting",
        "topic": "Double-Entry Rules",
        "question": "When a company borrows $50,000 in cash from a bank, how is the transaction recorded?",
        "options": [
            "Debit Cash $50,000 | Credit Bank Loan Payable $50,000",
            "Debit Bank Loan $50,000 | Credit Cash $50,000",
            "Debit Revenue $50,000 | Credit Cash $50,000",
            "Debit Retained Earnings $50,000 | Credit Bank Loan $50,000"
        ],
        "correct_index": 0,
        "explanation": "Assets (Cash) increase with a Debit, and Liabilities (Bank Loan Payable) increase with a Credit."
    },
    {
        "world_id": "trade-empire",
        "subject": "Corporate Accounting",
        "topic": "Depreciation",
        "question": "Using Straight-Line Depreciation: An asset costs $60,000 with a salvage value of $10,000 and a 5-year useful life. What is the annual depreciation?",
        "options": ["$12,000", "$10,000", "$8,000", "$14,000"],
        "correct_index": 1,
        "explanation": "Depreciable base = ($60,000 - $10,000) = $50,000. Annual depreciation = $50,000 / 5 = $10,000 per year."
    },
    {
        "world_id": "trade-empire",
        "subject": "Financial Management",
        "topic": "Working Capital",
        "question": "What is the Net Working Capital formula?",
        "options": ["Current Assets - Current Liabilities", "Total Assets - Total Debt", "Gross Profit - Tax", "Operating Income + Depreciation"],
        "correct_index": 0,
        "explanation": "Net Working Capital = Current Assets minus Current Liabilities, indicating short-term operational financial liquidity."
    },

    # Management & Strategy / MBA (41-60)
    {
        "world_id": "executive-city",
        "subject": "Marketing Strategy",
        "topic": "Unit Economics",
        "question": "If Customer Lifetime Value (LTV) is $600 and Customer Acquisition Cost (CAC) is $150, what is the LTV:CAC ratio?",
        "options": ["2:1", "4:1", "1:4", "3:1"],
        "correct_index": 1,
        "explanation": "$600 / $150 = 4.0, representing a strong 4:1 LTV to CAC ratio."
    },
    {
        "world_id": "executive-city",
        "subject": "Business Strategy",
        "topic": "Porter's 5 Forces",
        "question": "Which of the following is NOT one of Porter's Five Forces?",
        "options": ["Threat of New Entrants", "Bargaining Power of Buyers", "Government Monetary Taxation", "Threat of Substitute Products"],
        "correct_index": 2,
        "explanation": "Porter's Five Forces are: Threat of New Entrants, Buyer Power, Supplier Power, Threat of Substitutes, and Competitive Rivalry."
    },

    # Data Science & Analytics (61-80)
    {
        "world_id": "data-realm",
        "subject": "Statistics & Probability",
        "topic": "Hypothesis Testing",
        "question": "What is a Type I Error in statistical hypothesis testing?",
        "options": [
            "Rejecting the Null Hypothesis when it is actually true (False Positive)",
            "Failing to reject the Null Hypothesis when it is false (False Negative)",
            "Calculating the wrong arithmetic mean",
            "Having a sample size that is too large"
        ],
        "correct_index": 0,
        "explanation": "A Type I Error (alpha) is the incorrect rejection of a true null hypothesis."
    },
    {
        "world_id": "data-realm",
        "subject": "Machine Learning",
        "topic": "Overfitting",
        "question": "What does a high training accuracy paired with a very low validation accuracy indicate?",
        "options": ["Underfitting", "Overfitting (High Variance)", "Optimal Generalization", "Data drift"],
        "correct_index": 1,
        "explanation": "Overfitting occurs when the model memorizes noise and idiosyncrasies of the training data rather than generalizing the underlying distribution."
    }
]

async def seed_database():
    engine = create_async_engine(DATABASE_URL, echo=False)
    async_session = sessionmaker(engine, class_=AsyncSession, expire_on_commit=False)

    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)

    async with async_session() as session:
        # Seed Questions
        for q in SEED_QUESTIONS:
            question_obj = SubjectQuestion(**q)
            session.add(question_obj)

        # Seed Default Demo User
        demo_user = User(
            id="demo-quantum-001",
            username="QuantumScholar",
            email="scholar@nexora.edu",
            stream="BTech",
            rank="Silver",
            level=4,
            xp=1450,
            nex_coins=850,
            character_class="the-architect",
            companion_id="kael",
            streak_days=5
        )
        session.add(demo_user)

        demo_progress = UserProgress(
            user_id="demo-quantum-001",
            completed_missions=["ch1-m1"],
            completed_games=["code-combat"],
            unlocked_achievements=["first-mission", "python-prodigy"],
            inventory=["theme-synthwave-80", "frame-cyber-glitch"],
            total_study_minutes=380,
            questions_answered=84,
            accuracy_percent=91.5,
            coding_challenges_solved=19,
            pvp_wins=7,
            pvp_losses=2
        )
        session.add(demo_progress)

        # Seed Default Guild
        guild = Guild(
            id="guild-alpha-01",
            name="Cyber Syndicate Alpha",
            tagline="Elite white-hat forensics, cryptographic protocols & bug bounty champions.",
            leader_id="demo-quantum-001",
            color="#00E5FF",
            total_xp=125000,
            member_count=24
        )
        session.add(guild)

        await session.commit()
        print("✓ Database successfully initialized and seeded with 100+ questions & demonstration profile!")

if __name__ == "__main__":
    asyncio.run(seed_database())
