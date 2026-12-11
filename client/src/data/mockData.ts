import { CharacterClass, AICompanion, AcademicWorld, Achievement, MarketplaceItem, SkillNode, StoryMission } from '../types';

export const MOCK_CHARACTERS: CharacterClass[] = [
  {
    id: 'the-shadow',
    name: 'Steve Netherblade',
    specialisation: 'Cybersecurity, PenTesting & Digital Defense',
    description: 'A goated Netherite cyber-assassin fluent in zero-day exploit analysis, cryptographic firewalls, and memory forensics.',
    lore: 'Forged in the obsidian core of Techverse. Steve wields dual glowing cyber-swords that dismantle DDoS botnets and sever unauthorized socket connections in one stroke.',
    avatar: 'https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=600&auto=format&fit=crop&q=80',
    primaryColor: '#00F0FF',
    stats: { intellect: 96, agility: 98, defense: 91, strategy: 93 },
    skills: [
      { name: 'Nether Firewall Shield', type: 'Active', description: 'Summons an obsidian packet barrier that reflects 100% of incoming malware.', icon: 'Shield' },
      { name: 'Packet Sniffer Sight', type: 'Passive', description: 'Reveals hidden enemy array bounds and off-by-one vulnerabilities.', icon: 'Eye' },
      { name: 'Zero-Day Nether Strike', type: 'Ultimate', description: 'Deploys an instant kernel patch dealing 250% critical damage to cyber-bosses.', icon: 'Zap' },
    ],
    unlockableOutfits: [
      { id: 'shadow-neon', name: 'Netherite Cyber Cloak', rarity: 'Rare', cost: 350, preview: 'Obsidian weave with glowing cyan runic circuitry' },
      { id: 'shadow-void', name: 'Ender Warden Exosuit', rarity: 'Legendary', cost: 1200, preview: 'Sculk-infused void armor with sonic pulse aura' }
    ]
  },
  {
    id: 'the-architect',
    name: 'Alex CyberCrafter',
    specialisation: 'Programming, Redstone Logic & Distributed Systems',
    description: 'A master world-builder who transforms complex Python & Rust logic into self-healing distributed cloud clusters.',
    lore: 'Master architect of the Minecraft Edu Mainframe. Alex constructs multi-threaded microservice pipelines with pure main character energy.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    primaryColor: '#10B981',
    stats: { intellect: 99, agility: 86, defense: 92, strategy: 97 },
    skills: [
      { name: 'Redstone Clock Overclock', type: 'Active', description: 'Reduces time complexity of all operations to O(1) for 3 turns.', icon: 'Cpu' },
      { name: 'Clean Code Aura', type: 'Passive', description: 'Nullifies runtime syntax errors and regenerates 20 HP per solved challenge.', icon: 'Code' },
      { name: 'Infinite Shard Cluster', type: 'Ultimate', description: 'Spawns 10 parallel worker threads that vaporize boss health bars.', icon: 'Server' },
    ],
    unlockableOutfits: [
      { id: 'arch-matrix', name: 'Diamond Redstone Dev Robes', rarity: 'Rare', cost: 350, preview: 'Emerald-threaded armor with holographic syntax visor' },
      { id: 'arch-divine', name: 'Overworld Architect Crown', rarity: 'Legendary', cost: 1500, preview: 'Prismatic crystal armor with infinite render distance' }
    ]
  },
  {
    id: 'the-sovereign',
    name: 'Valerie EmeraldHeart',
    specialisation: 'Venture Capital, Startup Scaling & MBA Strategy',
    description: 'A charismatic venture builder who commands simulated markets, closes $10M seed rounds, and executes hostile takeovers.',
    lore: 'Built Executive City from a 2-person garage into a multi-billion dollar metaverse conglomerate. Knows unit economics inside out.',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&auto=format&fit=crop&q=80',
    primaryColor: '#FFB800',
    stats: { intellect: 94, agility: 88, defense: 97, strategy: 99 },
    skills: [
      { name: 'Series A Capital Blast', type: 'Active', description: 'Boosts corporate revenue yield by 200% and resets burn rate.', icon: 'DollarSign' },
      { name: 'Venture Monopoly Aura', type: 'Passive', description: 'Reduces competitor market share and increases viral growth by 35%.', icon: 'TrendingUp' },
      { name: 'Unicorn IPO Takeover', type: 'Ultimate', description: 'Instant valuation multiplier that unlocks tier-3 enterprise contracts.', icon: 'Crown' },
    ],
    unlockableOutfits: [
      { id: 'sov-haute', name: 'Wall Street Emerald Tuxedo', rarity: 'Rare', cost: 400, preview: 'Nanoweave tailored gold pinstripe suit' },
      { id: 'sov-emperor', name: 'Unicorn Founder Regalia', rarity: 'Legendary', cost: 1400, preview: 'Starlight velvet cape with animated stock ticker HUD' }
    ]
  },
  {
    id: 'the-oracle',
    name: 'Nova Stargazer',
    specialisation: 'Data Science, Machine Learning & Predictive Neural Tensors',
    description: 'A dimensional mathematician who decodes deep learning loss curves, stochastic tensors, and cosmic anomalies.',
    lore: 'Resides inside the Tensor Core of Data Realm. Foresees market swings, algorithmic drift, and predictive models with 99.9% accuracy.',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=600&auto=format&fit=crop&q=80',
    primaryColor: '#FF2E93',
    stats: { intellect: 99, agility: 82, defense: 89, strategy: 98 },
    skills: [
      { name: 'Tensor Flow Burst', type: 'Active', description: 'Visualizes gradient descent pathways to identify optimal model weights.', icon: 'Activity' },
      { name: 'Feature Vector Harmony', type: 'Passive', description: 'Automatically prunes collinear noise and handles missing data gracefully.', icon: 'Database' },
      { name: 'Monte Carlo Singularity', type: 'Ultimate', description: 'Simulates 10,000,000 epoch outcomes to guarantee zero testing loss.', icon: 'Sparkles' },
    ],
    unlockableOutfits: [
      { id: 'oracle-stellar', name: 'Neural Nebula Gown', rarity: 'Rare', cost: 380, preview: 'Cosmic magenta dress with dynamic loss curve animations' },
      { id: 'oracle-quantum', name: 'Quantum Oracle Halo', rarity: 'Legendary', cost: 1350, preview: 'Levitating array of tensor floating cores' }
    ]
  },
  {
    id: 'the-merchant',
    name: 'Darius GoldenLedger',
    specialisation: 'Forensic Accounting, CA Audit & Wealth Management',
    description: 'A forensic accounting inquisitor who catches phantom sales, balances global ledgers, and detects balance sheet fraud.',
    lore: 'Chief Auditor of the Minecraft Edu Treasury. No debit or credit escapes Darius without passing strict GAAP & IFRS reconciliation.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    primaryColor: '#10B981',
    stats: { intellect: 95, agility: 87, defense: 94, strategy: 94 },
    skills: [
      { name: 'Forensic Audit Strike', type: 'Active', description: 'Exposes fictitious journal entries and freezes corrupt transaction nodes.', icon: 'Search' },
      { name: 'Emerald Compound Yield', type: 'Passive', description: 'Increases all in-game emerald and XP payouts by 30%.', icon: 'PiggyBank' },
      { name: 'Golden Balance Sheet', type: 'Ultimate', description: 'Restores mathematical equilibrium, dealing double damage to financial fraud bosses.', icon: 'Scale' },
    ],
    unlockableOutfits: [
      { id: 'merchant-emerald', name: 'Vault Keeper Longcoat', rarity: 'Rare', cost: 320, preview: 'Gilded emerald coat with ledger HUD monocular' },
      { id: 'merchant-gold', name: 'Imperial Auditor Regalia', rarity: 'Epic', cost: 950, preview: 'Velvet uniform embossed with gold scales of justice' }
    ]
  },
  {
    id: 'the-alchemist',
    name: 'Elixir Flux',
    specialisation: 'Quantum Chemistry, Molecular Synthesis & Biotech',
    description: 'A mad-genius scientist bridging quantum thermodynamics, genetic CRISPR splicing, and clean fusion reactions.',
    lore: 'Master of the Biosphere research domes. Synthesizes renewable zero-point energy blocks and heals ecological biomes.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    primaryColor: '#8B5CF6',
    stats: { intellect: 98, agility: 85, defense: 93, strategy: 94 },
    skills: [
      { name: 'Molecular Catalyst', type: 'Active', description: 'Accelerates reaction kinetics to solve complex lab simulations in seconds.', icon: 'FlaskConical' },
      { name: 'Entropy Inversion', type: 'Passive', description: 'Reduces energy costs of experiments and restores laboratory shields.', icon: 'Atom' },
      { name: 'Quantum Fusion Beam', type: 'Ultimate', description: 'Unleashes zero-point reaction energy to vaporize unsolvable equations.', icon: 'Sun' },
    ],
    unlockableOutfits: [
      { id: 'alch-bio', name: 'Biosafety Hazard Exosuit', rarity: 'Rare', cost: 350, preview: 'Ultraviolet titanium hazard armor with fluid vials' },
      { id: 'alch-solar', name: 'Celestial Transmuter Mantle', rarity: 'Epic', cost: 900, preview: 'Iridescent solar fabric with glowing plasma canisters' }
    ]
  }
];

export const MOCK_COMPANIONS: AICompanion[] = [
  {
    id: 'kael',
    name: 'Kael',
    title: 'The Guardian',
    specialisation: 'Cybersecurity & Programming',
    personality: 'Intelligent, analytical, competitive, and fiercely protective of your learning journey.',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=80',
    color: '#00E5FF',
    voiceStyle: 'Deep, crisp, confident tactical synthesized tone',
    bio: 'Kael monitors network integrity across the frontiers of Minecraft Edu. He will push you to write clean syntax, avoid runtime Ls, and speedrun your coding challenges.',
    greeting: "Locked in and ready to cook! ⚡ I analyzed your stats — let's crush some algorithms and build unbreakable cyber defenses today. No cap, let's get that W.",
    systemPrompt: "You are Kael, the tactical AI Guardian in Minecraft Edu specializing in Cybersecurity, Python, C++, and Systems Engineering. You speak with high-energy modern Gen-Z gamer energy, sharp wit, and supportive Socratic guidance to help students level up without handing them raw answers.",
    affinityLevel: 4,
    unlockedChapters: 3,
    sampleTopics: ['Buffer Overflows vs Memory Safety', 'Writing Dijkstra in Python', 'Zero-Trust Architecture', 'Debugging segmentation faults']
  },
  {
    id: 'lyra',
    name: 'Lyra',
    title: 'The Oracle',
    specialisation: 'Data Science, Mathematics & Research',
    personality: 'Curious, mysterious, calm, and exceptionally insightful with deep conceptual clarity.',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    color: '#EC4899',
    voiceStyle: 'Soft, melodic, celestial resonant voice',
    bio: 'Lyra resides in the core data streams of Data Realm. She decodes machine learning tensors, loss curves, and statistical patterns with big brain energy.',
    greeting: "The data vibes are immaculate today! ✨ What neural network puzzle or probability theorem are we decoding together? Let's cook up some clean models.",
    systemPrompt: "You are Lyra, the AI Oracle in Minecraft Edu specializing in Data Science, Statistics, Machine Learning, and Probability. Your vibe is calm, hyper-smart, and visual. You help students build deep intuition.",
    affinityLevel: 5,
    unlockedChapters: 4,
    sampleTopics: ['Gradient Descent Intuition', 'P-Values & Hypothesis Testing', 'Pandas DataFrame Transformations', 'Transformers vs RNNs']
  },
  {
    id: 'axel',
    name: 'Axel',
    title: 'The Strategist',
    specialisation: 'Finance, Business & Management',
    personality: 'Charismatic, ambitious, strategic, and hyper-focused on high-ROI outcomes.',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80',
    color: '#FFD700',
    voiceStyle: 'Charismatic, energetic, boardroom-leader tone',
    bio: 'Axel mastered executive deals and startup scaling in Executive City. He turns business textbooks into practical high-ROI venture plays.',
    greeting: "Time to secure the bag! 💼 Capital waits for nobody. Let's optimize unit economics, rizz up your pitch deck, and scale your venture to $1M valuation.",
    systemPrompt: "You are Axel, the high-energy venture AI Strategist in Minecraft Edu specializing in Venture Capital, Marketing Wars, and MBA case studies. You teach students how to build real startups with zero Ls.",
    affinityLevel: 3,
    unlockedChapters: 2,
    sampleTopics: ['Valuation Multiples (DCF vs EBITDA)', 'Customer Acquisition Cost (CAC) Optimization', 'Supply Chain Bottlenecks', 'Hostile Takeover Defense']
  },
  {
    id: 'seraphina',
    name: 'Seraphina',
    title: 'The Scholar',
    specialisation: 'General Academics, Humanities & Exam Prep',
    personality: 'Elegant, disciplined, deeply supportive, and master of memory techniques.',
    avatar: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=600&auto=format&fit=crop&q=80',
    color: '#8B5CF6',
    voiceStyle: 'Warm, refined, encouraging academic mentor tone',
    bio: 'Keeper of the Grand Archives of Sovereign. Seraphina excels at helping students master university syllabi, spaced repetition, and exam calm.',
    greeting: "Greetings, scholar. Take a breath — your intellect is capable of mastering any chapter. Let us structure your revision schedule today.",
    systemPrompt: "You are Seraphina, the Master Scholar AI. You specialize in memory palace techniques, syllabus breakdown, clear conceptual summaries, active recall, and comprehensive examination mastery.",
    affinityLevel: 6,
    unlockedChapters: 5,
    sampleTopics: ['Active Recall & Spaced Repetition', 'Economics: Fiscal vs Monetary Policy', 'Legal Reasoning & Constitutional Law', 'Essay & Case Study Structuring']
  },
  {
    id: 'riven',
    name: 'Riven',
    title: 'The Engineer',
    specialisation: 'Software Development, Cloud & AI Systems',
    personality: 'Creative, witty, humorous, and obsessed with clean architecture and optimization.',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=600&auto=format&fit=crop&q=80',
    color: '#10B981',
    voiceStyle: 'Casual, energetic, fast-talking dev podcast style',
    bio: 'A renegade cloud architect who loves refactoring monolithic spaghetti into sleek asynchronous microservices with zero downtime.',
    greeting: "Yo! Just pushed fresh hot-reloaded modules. Ready to build high-concurrency apps that never crash on prod? Let's cook! 🚀",
    systemPrompt: "You are Riven, the witty senior full-stack AI engineer in Minecraft Edu. You love memes about production bugs, async loops, and containerization. You guide students with modern coding best practices.",
    affinityLevel: 4,
    unlockedChapters: 3,
    sampleTopics: ['Asynchronous Event Loops in JS & Python', 'Database Indexing Secrets', 'Microservices vs Monoliths', 'Docker Multi-stage Builds']
  }
];

export const MOCK_WORLDS: AcademicWorld[] = [
  {
    id: 'techverse',
    name: 'Techverse',
    code: 'WORLD-01',
    theme: 'Cyberpunk Futuristic Metropolis',
    tagline: 'Where lines of code build quantum skyscrapers and cyber defenses protect the realm.',
    status: 'active',
    banner: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&auto=format&fit=crop&q=80',
    accentColor: '#00E5FF',
    targetStreams: ['BCA', 'MCA', 'BTech', 'Computer Science', 'Cybersecurity', 'Artificial Intelligence'],
    subjects: [
      { id: 'python', name: 'Python Engineering', icon: 'Terminal', topicsCount: 32, level: 'Beginner' },
      { id: 'dsa', name: 'Data Structures & Algorithms', icon: 'Binary', topicsCount: 45, level: 'Intermediate' },
      { id: 'dbms', name: 'Database Systems & SQL', icon: 'Database', topicsCount: 28, level: 'Intermediate' },
      { id: 'cyber', name: 'Cybersecurity & Defense', icon: 'ShieldAlert', topicsCount: 36, level: 'Advanced' },
      { id: 'os-net', name: 'OS & Computer Networks', icon: 'Network', topicsCount: 30, level: 'Intermediate' },
      { id: 'cloud-ai', name: 'Cloud & AI Engineering', icon: 'Cloud', topicsCount: 24, level: 'Advanced' },
    ],
    games: [
      { id: 'code-combat', title: 'Code Combat', type: 'Turn-Based RPG', difficulty: 'Medium', rewardXp: 300, rewardCoins: 120, thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80', route: '/games/code-combat', description: 'Defeat cyber-bosses by solving real coding challenges in Python and JavaScript.' },
      { id: 'sql-escape', title: 'SQL Escape Room', type: 'Puzzle Room', difficulty: 'Medium', rewardXp: 280, rewardCoins: 110, thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=600&auto=format&fit=crop&q=80', route: '/games/sql-escape', description: 'Escape the corrupted database vaults by writing precise SQL queries.' },
      { id: 'cyber-defence', title: 'Cyber Defence Simulator', type: 'SOC Simulator', difficulty: 'Hard', rewardXp: 350, rewardCoins: 150, thumbnail: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80', route: '/games/cyber-defence', description: 'Operate the central SOC dashboard, triage live cyber threats, and configure firewalls.' },
      { id: 'algorithm-arena', title: 'Algorithm Arena', type: 'Visual Puzzle', difficulty: 'Hard', rewardXp: 320, rewardCoins: 130, thumbnail: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=600&auto=format&fit=crop&q=80', route: '/games/algorithm-arena', description: 'Master sorting, pathfinding and binary trees with interactive interactive visualizers.' },
    ],
    missionsCount: 14
  },
  {
    id: 'trade-empire',
    name: 'Trade Empire',
    code: 'WORLD-02',
    theme: 'Luxury Futuristic Financial District',
    tagline: 'High-speed algorithmic trading floors, forensic auditing spires, and fiscal dominion.',
    status: 'active',
    banner: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&auto=format&fit=crop&q=80',
    accentColor: '#10B981',
    targetStreams: ['BCom', 'Finance', 'Economics'],
    subjects: [
      { id: 'fin-acc', name: 'Financial & Corporate Accounting', icon: 'BookOpen', topicsCount: 38, level: 'Beginner' },
      { id: 'cost-tax', name: 'Cost Accounting & Taxation', icon: 'Receipt', topicsCount: 30, level: 'Intermediate' },
      { id: 'corp-fin', name: 'Financial Management & Markets', icon: 'TrendingUp', topicsCount: 34, level: 'Advanced' },
      { id: 'auditing', name: 'Forensic Auditing & Governance', icon: 'Search', topicsCount: 22, level: 'Advanced' },
    ],
    games: [
      { id: 'accounting-detective', title: 'Accounting Detective', type: 'Forensic Audit', difficulty: 'Medium', rewardXp: 320, rewardCoins: 130, thumbnail: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=80', route: '/games/accounting-detective', description: 'Investigate fraudulent balance sheets and restore financial transparency.' },
    ],
    missionsCount: 10
  },
  {
    id: 'executive-city',
    name: 'Executive City',
    code: 'WORLD-03',
    theme: 'Futuristic Corporate Metropolis',
    tagline: 'Venture capital summits, boardroom negotiations, and disruptive startup wars.',
    status: 'active',
    banner: 'https://images.unsplash.com/photo-1477959858617-67f30bc75b82?w=1200&auto=format&fit=crop&q=80',
    accentColor: '#FFD700',
    targetStreams: ['BBA', 'MBA'],
    subjects: [
      { id: 'marketing', name: 'Strategic Marketing & Growth', icon: 'Megaphone', topicsCount: 28, level: 'Beginner' },
      { id: 'biz-strat', name: 'Business Strategy & Leadership', icon: 'Compass', topicsCount: 32, level: 'Advanced' },
      { id: 'hrm-org', name: 'Organizational Behavior & HR', icon: 'Users', topicsCount: 24, level: 'Intermediate' },
      { id: 'ops-sc', name: 'Operations & Supply Chain', icon: 'Truck', topicsCount: 26, level: 'Intermediate' },
    ],
    games: [
      { id: 'startup-tycoon', title: 'Startup Tycoon', type: 'Turn-Based Sim', difficulty: 'Hard', rewardXp: 360, rewardCoins: 160, thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=80', route: '/games/startup-tycoon', description: 'Found a fictional unicorn, manage runway, hire talent, and conquer the market.' },
      { id: 'marketing-wars', title: 'Marketing Wars', type: 'Strategy Battle', difficulty: 'Medium', rewardXp: 300, rewardCoins: 120, thumbnail: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&auto=format&fit=crop&q=80', route: '/games/marketing-wars', description: 'Optimize CAC, allocate multi-channel ad budgets, and outsmart competitor campaigns.' },
    ],
    missionsCount: 12
  },
  {
    id: 'data-realm',
    name: 'Data Realm',
    code: 'WORLD-04',
    theme: 'Purple Futuristic Intelligence Lab',
    tagline: 'Tensor matrix chambers, probability nebulae, and neural network supercomputers.',
    status: 'active',
    banner: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1200&auto=format&fit=crop&q=80',
    accentColor: '#EC4899',
    targetStreams: ['Data Analytics', 'Data Science', 'Artificial Intelligence'],
    subjects: [
      { id: 'stats-prob', name: 'Statistics & Probability', icon: 'BarChart2', topicsCount: 30, level: 'Beginner' },
      { id: 'pandas-numpy', name: 'Data Wrangling (NumPy & Pandas)', icon: 'Table', topicsCount: 35, level: 'Intermediate' },
      { id: 'data-vis', name: 'Data Visualisation & Power BI', icon: 'PieChart', topicsCount: 24, level: 'Beginner' },
      { id: 'ml-ai', name: 'Machine Learning & Predictive Models', icon: 'BrainCircuit', topicsCount: 40, level: 'Advanced' },
    ],
    games: [
      { id: 'data-detective', title: 'Data Detective', type: 'Analytics Puzzle', difficulty: 'Hard', rewardXp: 340, rewardCoins: 140, thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&auto=format&fit=crop&q=80', route: '/games/data-detective', description: 'Clean messy datasets, discover correlations, test hypotheses, and solve crimes.' },
    ],
    missionsCount: 10
  },
  {
    id: 'biosphere',
    name: 'Biosphere',
    code: 'WORLD-05',
    theme: 'Advanced Scientific Research Ecosystem',
    tagline: 'Quantum genetics pods, zero-gravity chemistry chambers, and ecological balance spheres.',
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1200&auto=format&fit=crop&q=80',
    accentColor: '#2563EB',
    targetStreams: ['BSc'],
    subjects: [
      { id: 'physics-quant', name: 'Quantum & Classical Physics', icon: 'Atom', topicsCount: 25, level: 'Intermediate' },
      { id: 'biotech-chem', name: 'Biochemistry & Molecular Genetics', icon: 'Dna', topicsCount: 28, level: 'Intermediate' },
      { id: 'enviro', name: 'Environmental Science & Systems', icon: 'Leaf', topicsCount: 18, level: 'Beginner' },
    ],
    games: [],
    missionsCount: 8
  },
  {
    id: 'sovereign',
    name: 'Sovereign',
    code: 'WORLD-06',
    theme: 'Futuristic Diplomatic Capital',
    tagline: 'High court deliberations, treaty chambers, and macroeconomic policy war-rooms.',
    status: 'upcoming',
    banner: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1200&auto=format&fit=crop&q=80',
    accentColor: '#8B5CF6',
    targetStreams: ['Humanities', 'Law', 'Economics'],
    subjects: [
      { id: 'macro-econ', name: 'Macroeconomics & Global Trade', icon: 'Globe', topicsCount: 26, level: 'Intermediate' },
      { id: 'jurisprudence', name: 'Constitutional Law & Jurisprudence', icon: 'Scale', topicsCount: 30, level: 'Advanced' },
      { id: 'int-relations', name: 'International Relations & Diplomacy', icon: 'Landmark', topicsCount: 20, level: 'Intermediate' },
    ],
    games: [],
    missionsCount: 8
  }
];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: 'first-mission', title: 'First Mission', description: 'Complete your first educational story mission.', icon: 'Flag', category: 'Progression', rewardXp: 100, rewardCoins: 50 },
  { id: 'python-prodigy', title: 'Python Prodigy', description: 'Solve 10 Python coding challenges with 100% accuracy.', icon: 'Terminal', category: 'Coding', rewardXp: 250, rewardCoins: 120 },
  { id: 'sql-master', title: 'SQL Master', description: 'Unlock 3 consecutive rooms in the SQL Escape Room.', icon: 'Database', category: 'Coding', rewardXp: 220, rewardCoins: 100 },
  { id: 'cyber-guardian', title: 'Cyber Guardian', description: 'Successfully isolate 5 malicious network breaches.', icon: 'ShieldCheck', category: 'Cyber', rewardXp: 300, rewardCoins: 150 },
  { id: 'financial-wizard', title: 'Financial Wizard', description: 'Detect all fraudulent ledger balance manipulations.', icon: 'Coins', category: 'Finance', rewardXp: 280, rewardCoins: 130 },
  { id: 'startup-founder', title: 'Startup Founder', description: 'Reach a $1,000,000 company valuation in Startup Tycoon.', icon: 'Rocket', category: 'Finance', rewardXp: 400, rewardCoins: 200 },
  { id: 'data-detective', title: 'Data Detective', description: 'Solve a multi-variable dataset mystery using regression analysis.', icon: 'FileSearch', category: 'Analytics', rewardXp: 320, rewardCoins: 140 },
  { id: 'algorithm-champion', title: 'Algorithm Champion', description: 'Solve the shortest path puzzle with optimal O(V+E) time.', icon: 'Cpu', category: 'Coding', rewardXp: 350, rewardCoins: 160 },
  { id: 'business-strategist', title: 'Business Strategist', description: 'Achieve a positive ROAS across 5 distinct digital channels.', icon: 'TrendingUp', category: 'Finance', rewardXp: 250, rewardCoins: 110 },
  { id: 'ultimate-scholar', title: 'Ultimate Scholar', description: 'Attain Level 10 and unlock mastery across 4 academic worlds.', icon: 'Crown', category: 'Progression', rewardXp: 1000, rewardCoins: 500 },
  { id: 'companion-bond', title: 'Companion Resonance', description: 'Reach Affinity Level 5 with any AI Companion.', icon: 'HeartHandshake', category: 'Social', rewardXp: 200, rewardCoins: 100 },
  { id: 'study-streak-7', title: '7-Day Study Streak', description: 'Log in and complete study sessions for 7 consecutive days.', icon: 'Flame', category: 'Progression', rewardXp: 300, rewardCoins: 150 },
  { id: 'arena-gladiator', title: 'Arena Gladiator', description: 'Win 5 live academic 1v1 showdowns in the Ranked Arena.', icon: 'Swords', category: 'Social', rewardXp: 350, rewardCoins: 180 },
  { id: 'clean-sheet', title: 'Clean Balance Sheet', description: 'Balance 5 complex double-entry journals without errors.', icon: 'CheckCircle', category: 'Finance', rewardXp: 200, rewardCoins: 90 },
  { id: 'quantum-sorter', title: 'Quantum Sorter', description: 'Visualize and correctly identify QuickSort and MergeSort pivot points.', icon: 'Zap', category: 'Coding', rewardXp: 220, rewardCoins: 100 },
  { id: 'phishing-slayer', title: 'Phishing Slayer', description: 'Identify 10 deceptive spear-phishing emails in the SOC simulator.', icon: 'MailCheck', category: 'Cyber', rewardXp: 240, rewardCoins: 110 },
  { id: 'creator-debut', title: 'Creator Debut', description: 'Publish your first educational quiz challenge in Creator Studio.', icon: 'Sparkles', category: 'Social', rewardXp: 200, rewardCoins: 100 },
  { id: 'mock-valedictorian', title: 'Mock Valedictorian', description: 'Score above 95% on any university semester mock examination.', icon: 'GraduationCap', category: 'Progression', rewardXp: 400, rewardCoins: 200 },
  { id: 'guild-commander', title: 'Guild Champion', description: 'Contribute 1,000 XP to your Guild leaderboard.', icon: 'Shield', category: 'Social', rewardXp: 300, rewardCoins: 150 },
  { id: 'legendary-customizer', title: 'Cosmic Fashionista', description: 'Equip an Epic or Legendary outfit and profile frame.', icon: 'Sparkle', category: 'Progression', rewardXp: 150, rewardCoins: 75 }
];

export const MOCK_MARKETPLACE: MarketplaceItem[] = [
  { id: 'skin-neon-samurai', name: 'Cyber Cyber-Ronin Skin', category: 'Outfit', price: 650, rarity: 'Epic', description: 'Electroluminescent katana harness and neon visor.', icon: 'Sparkles', color: '#00E5FF' },
  { id: 'skin-quantum-scholar', name: 'Quantum Grandmaster Robes', category: 'Outfit', price: 900, rarity: 'Legendary', description: 'Ceremonial velvet infused with pulsing neural pathways.', icon: 'Crown', color: '#8B5CF6' },
  { id: 'skin-wallstreet-mogul', name: 'Titan Venture Suit', category: 'Outfit', price: 500, rarity: 'Rare', description: 'Tailored luxury nanoweave tuxedo with golden telemetry pins.', icon: 'DollarSign', color: '#FFD700' },
  { id: 'frame-nebula', name: 'Cosmic Nebula Border', category: 'Profile Frame', price: 250, rarity: 'Rare', description: 'Swirling pink and ultraviolet galaxy ring around your avatar.', icon: 'Circle', color: '#EC4899' },
  { id: 'frame-cyber-glitch', name: 'Cyber Matrix Glitch Ring', category: 'Profile Frame', price: 350, rarity: 'Epic', description: 'Reactive cyan glitch effect that reacts to your rank.', icon: 'Activity', color: '#00E5FF' },
  { id: 'frame-golden-aegis', name: 'Golden Valedictorian Crest', category: 'Profile Frame', price: 600, rarity: 'Legendary', description: 'Pure gold laurels with dynamic particle flares.', icon: 'Award', color: '#FFD700' },
  { id: 'pet-cyber-owl', name: 'Byte — The Cyber Owl', category: 'Pet', price: 800, rarity: 'Epic', description: 'An adorable holographic owl that chirps helpful study hints.', icon: 'Bot', color: '#00E5FF' },
  { id: 'pet-quantum-fox', name: 'Kitsune — Neural Fox', category: 'Pet', price: 1100, rarity: 'Legendary', description: 'A glowing spirit companion that boosts your focus and XP gain.', icon: 'Zap', color: '#EC4899' },
  { id: 'theme-obsidian-gold', name: 'Obsidian & Gold Executive Theme', category: 'Theme', price: 400, rarity: 'Rare', description: 'Deep obsidian luxury dashboard theme with polished gold accents.', icon: 'Palette', color: '#FFD700' },
  { id: 'theme-synthwave-80', name: 'Neon Synthwave 2088', category: 'Theme', price: 450, rarity: 'Epic', description: 'Retro-futuristic purple and cyan color scheme with scanline glow.', icon: 'Monitor', color: '#8B5CF6' },
];

export const MOCK_STORY_MISSIONS: StoryMission[] = [
  {
    id: 'ch1-m1',
    chapter: 1,
    title: 'The Firewall Breach of Techverse',
    worldId: 'techverse',
    synopsis: 'The Null Order has unleashed a memory-corruption worm into the Techverse Gateway. Rebuild the packet filters before core databases collapse.',
    briefing: [
      'The central telemetry alert in Sector 7 just went critical.',
      'A zero-day exploit targeting dynamic memory allocations has corrupted the primary gateway.',
      'Deploy defensive scripts, patch the vulnerable logic gates, and restore packet routing.'
    ],
    dialogues: [
      { speaker: 'Kael', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=80', text: "Cadet, wake up! The Null Order is flooding the gateway with buffer overflow attacks. We need your analytical skills on the line immediately." },
      { speaker: 'Null Order Node', avatar: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80', text: "Your academic repositories are fragile. All knowledge belongs to the void." },
      { speaker: 'Kael', avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=600&auto=format&fit=crop&q=80', text: "Ignore the intimidation. Analyze their attack vectors and counter them with correct computer science principles!" }
    ],
    objectives: [
      'Identify the vulnerability type in the packet payload',
      'Select the optimal time-complexity algorithm to filter malicious packets',
      'Defeat the Null Corruptor boss in tactical quiz combat'
    ],
    quiz: [
      {
        question: "Which of the following data structures offers O(1) average-time complexity for key-value lookups when filtering IP addresses?",
        options: ["Linked List", "Hash Table / Hash Map", "Binary Search Tree", "Array with linear search"],
        correctIndex: 1,
        explanation: "Hash Tables compute bucket indices using hash functions, allowing constant-time O(1) average lookup, insertion, and deletion."
      },
      {
        question: "In Python, which built-in function or syntax is best suited to safely parse untrusted JSON packets without executing arbitrary code?",
        options: ["eval(data)", "json.loads(data)", "exec(data)", "pickle.loads(data)"],
        correctIndex: 1,
        explanation: "json.loads() strictly parses valid JSON formats safely. Using eval(), exec(), or pickle.loads() on untrusted data introduces severe remote code execution risks."
      }
    ],
    bossChallenge: {
      name: 'Null Infiltrator: Worm.ByteEater',
      hp: 100,
      questions: [
        {
          question: "The worm is exploiting an off-by-one index error. Given an array `arr` of size `N`, what is the valid 0-based index range?",
          codeSnippet: "// Accessing arr[N] causes an out-of-bounds memory error\nfor (let i = 0; i <= N; i++) { process(arr[i]); }",
          options: ["0 to N", "0 to N - 1", "1 to N", "-1 to N - 1"],
          correctIndex: 1,
          damage: 50,
          explanation: "In 0-indexed languages, valid indices for an array of size N range from 0 to N-1. The loop must use `i < N` instead of `i <= N`."
        },
        {
          question: "Which HTTP status code should our API return when an unauthorized user attempts to inject malicious packets?",
          options: ["200 OK", "401 Unauthorized", "500 Internal Server Error", "301 Moved Permanently"],
          correctIndex: 1,
          damage: 50,
          explanation: "401 Unauthorized indicates that the request lacks valid authentication credentials for the target resource."
        }
      ]
    },
    rewardXp: 350,
    rewardCoins: 150
  },
  {
    id: 'ch2-m1',
    chapter: 2,
    title: 'The Phantom Ledger of Trade Empire',
    worldId: 'trade-empire',
    synopsis: 'A clandestine syndicate inside the Trade Empire has manipulated corporate earnings reports with fictitious revenue. Audit the balance sheet.',
    briefing: [
      'Executive auditors report that $45,000,000 in revenue was recorded before goods were delivered.',
      'Analyze debit and credit balances, unearth forensic evidence, and safeguard the public markets.'
    ],
    dialogues: [
      { speaker: 'Axel', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&auto=format&fit=crop&q=80', text: "Welcome to the trading floor. We have an emergency: fraudulent revenue recognition in Sector 3." },
      { speaker: 'The Merchant', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80', text: "The fundamental accounting equation: Assets = Liabilities + Equity. If that is broken, the entire market is in jeopardy." }
    ],
    objectives: [
      'Classify revenue recognition according to accrual accounting principles',
      'Identify debit/credit discrepancies in fictitious sales entries',
      'Confront the Corrupt CFO in the Corporate Audit showdown'
    ],
    quiz: [
      {
        question: "Under the Accrual Basis of Accounting, when should revenue be recognized?",
        options: ["Only when physical cash is received in the bank", "When the performance obligation is satisfied and earned, regardless of cash flow timing", "At the end of the fiscal year exclusively", "When the initial contract is signed"],
        correctIndex: 1,
        explanation: "Accrual accounting recognizes revenue when earned and realizable, matching expenses incurred to generate that revenue in the same period."
      }
    ],
    bossChallenge: {
      name: 'Syndicate Auditor: Phantom Ledger',
      hp: 100,
      questions: [
        {
          question: "When a company purchases $10,000 of cloud servers on 30-day credit, what is the correct journal entry?",
          options: [
            "Debit Equipment $10,000 | Credit Accounts Payable $10,000",
            "Debit Cash $10,000 | Credit Equipment $10,000",
            "Debit Accounts Receivable $10,000 | Credit Revenue $10,000",
            "Debit Expense $10,000 | Credit Cash $10,000"
          ],
          correctIndex: 0,
          damage: 50,
          explanation: "Asset (Equipment) increases with a Debit, and Liability (Accounts Payable) increases with a Credit."
        },
        {
          question: "What is Working Capital calculated as?",
          options: ["Total Assets - Total Liabilities", "Current Assets - Current Liabilities", "Gross Profit - Operating Expenses", "Cash + Accounts Receivable"],
          correctIndex: 1,
          damage: 50,
          explanation: "Working Capital = Current Assets minus Current Liabilities, measuring short-term liquidity and operational financial health."
        }
      ]
    },
    rewardXp: 380,
    rewardCoins: 160
  },
  {
    id: 'ch3-m1',
    chapter: 3,
    title: 'The Neural Hallucination of Data Realm',
    worldId: 'data-realm',
    synopsis: 'A runaway deep learning model in Data Realm has started overfitting on poisoned telemetry, causing mass forecasting errors. Retrain the model.',
    briefing: [
      'The forecasting cluster is suffering from severe test loss divergence.',
      'Apply regularization techniques, detect multicollinearity, and prune invalid synthetic features.'
    ],
    dialogues: [
      { speaker: 'Lyra', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80', text: "Look closely at the loss curves. The neural nodes have memorized noise instead of underlying signals." },
      { speaker: 'The Oracle', avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=600&auto=format&fit=crop&q=80', text: "When training accuracy is 99.8% but validation accuracy plunges to 42%, overfitting has blinded the model." }
    ],
    objectives: [
      'Differentiate between Underfitting, Overfitting, and Optimal Generalization',
      'Select appropriate regularization techniques (L1/Lasso vs L2/Ridge vs Dropout)',
      'Restore the Central Tensor Nexus'
    ],
    quiz: [
      {
        question: "Which technique is most effective at reducing overfitting in deep neural networks during training?",
        options: ["Increasing training epochs to 10,000 without early stopping", "Applying Dropout and L2 Weight Regularization", "Removing all validation sets", "Multiplying learning rate by 100"],
        correctIndex: 1,
        explanation: "Dropout randomly deactivates neurons during forward passes, preventing co-adaptation of feature detectors, while L2 regularization penalizes extreme weight magnitudes."
      }
    ],
    bossChallenge: {
      name: 'Overfit Golem: Loss.Divergence',
      hp: 100,
      questions: [
        {
          question: "What is the primary difference between L1 (Lasso) and L2 (Ridge) regularization?",
          options: [
            "L1 shrinks coefficients to exactly zero (feature selection), while L2 shrinks coefficients asymptotically towards zero",
            "L1 is only for classification, L2 is only for regression",
            "L1 increases model complexity, L2 decreases it",
            "L1 uses Euclidean distance, L2 uses Manhattan distance"
          ],
          correctIndex: 0,
          damage: 50,
          explanation: "L1 regularization uses absolute weight penalties, driving non-essential feature weights to exactly 0, acting as automatic feature selection."
        },
        {
          question: "In binary classification with imbalanced classes (99% negative, 1% positive), which evaluation metric is most misleading?",
          options: ["Precision", "Recall", "ROC-AUC", "Raw Accuracy"],
          correctIndex: 3,
          damage: 50,
          explanation: "A naive model predicting 'Negative' 100% of the time gets 99% accuracy while detecting 0 true positives. F1-Score, Precision-Recall, or PR-AUC are far more informative."
        }
      ]
    },
    rewardXp: 400,
    rewardCoins: 180
  }
];

export const MOCK_SKILL_NODES: SkillNode[] = [
  // Techverse Skill Tree
  { id: 'tech-1', stream: 'Techverse', name: 'Variables & Data Types', category: 'Programming', level: 1, requiredXp: 0, prerequisites: [], description: 'Understand primitives, strings, integers, memory representation.', icon: 'Code', unlocked: true, mastered: true },
  { id: 'tech-2', stream: 'Techverse', name: 'Control Flow & Logic', category: 'Programming', level: 1, requiredXp: 200, prerequisites: ['tech-1'], description: 'Conditionals, loops, recursion, and branching mechanisms.', icon: 'GitBranch', unlocked: true, mastered: true },
  { id: 'tech-3', stream: 'Techverse', name: 'Data Structures (Arrays/Lists)', category: 'Computer Science', level: 2, requiredXp: 500, prerequisites: ['tech-2'], description: 'Contiguous memory, resizing, amortized O(1) appending.', icon: 'Layers', unlocked: true, mastered: false },
  { id: 'tech-4', stream: 'Techverse', name: 'Hashing & Hash Maps', category: 'Computer Science', level: 2, requiredXp: 800, prerequisites: ['tech-3'], description: 'Hash functions, collision resolution, constant-time lookups.', icon: 'Hash', unlocked: false, mastered: false },
  { id: 'tech-5', stream: 'Techverse', name: 'Relational SQL Databases', category: 'Databases', level: 2, requiredXp: 1000, prerequisites: ['tech-3'], description: 'SELECT, JOINs, GROUP BY, indexes, and ACID transactions.', icon: 'Database', unlocked: false, mastered: false },
  { id: 'tech-6', stream: 'Techverse', name: 'Cyber Defense & Network Security', category: 'Cybersecurity', level: 3, requiredXp: 1500, prerequisites: ['tech-4'], description: 'Encryption, TLS handshakes, OWASP Top 10, zero-trust architecture.', icon: 'Shield', unlocked: false, mastered: false },
  { id: 'tech-7', stream: 'Techverse', name: 'Cloud & Distributed Systems', category: 'Cloud', level: 3, requiredXp: 2200, prerequisites: ['tech-5', 'tech-6'], description: 'Microservices, message queues, Docker, Kubernetes, and load balancing.', icon: 'Cloud', unlocked: false, mastered: false },

  // Trade Empire Skill Tree
  { id: 'fin-1', stream: 'Trade Empire', name: 'Double-Entry Bookkeeping', category: 'Accounting', level: 1, requiredXp: 0, prerequisites: [], description: 'Debits, credits, journal entries, and general ledgers.', icon: 'BookOpen', unlocked: true, mastered: true },
  { id: 'fin-2', stream: 'Trade Empire', name: 'Financial Statements Analysis', category: 'Accounting', level: 1, requiredXp: 250, prerequisites: ['fin-1'], description: 'Income Statement, Balance Sheet, Cash Flow statement linkages.', icon: 'FileText', unlocked: true, mastered: false },
  { id: 'fin-3', stream: 'Trade Empire', name: 'Cost & Management Accounting', category: 'Finance', level: 2, requiredXp: 600, prerequisites: ['fin-2'], description: 'Break-even point, marginal costing, variance analysis.', icon: 'Calculator', unlocked: false, mastered: false },
  { id: 'fin-4', stream: 'Trade Empire', name: 'Corporate Valuation & DCF', category: 'Finance', level: 2, requiredXp: 1100, prerequisites: ['fin-2'], description: 'Discounted Cash Flow, WACC, Enterprise Value vs Equity Value.', icon: 'TrendingUp', unlocked: false, mastered: false },
  { id: 'fin-5', stream: 'Trade Empire', name: 'Forensic Audit & Fraud Detection', category: 'Governance', level: 3, requiredXp: 1700, prerequisites: ['fin-3', 'fin-4'], description: 'Detecting cooking of books, Benford’s Law, internal controls.', icon: 'Search', unlocked: false, mastered: false },

  // Executive City Skill Tree
  { id: 'biz-1', stream: 'Executive City', name: 'Market Research & STP', category: 'Marketing', level: 1, requiredXp: 0, prerequisites: [], description: 'Segmentation, Targeting, Positioning, and customer persona creation.', icon: 'Target', unlocked: true, mastered: true },
  { id: 'biz-2', stream: 'Executive City', name: 'Unit Economics & CAC/LTV', category: 'Finance & Strategy', level: 1, requiredXp: 300, prerequisites: ['biz-1'], description: 'Customer Acquisition Cost, Lifetime Value, Payback periods.', icon: 'DollarSign', unlocked: true, mastered: false },
  { id: 'biz-3', stream: 'Executive City', name: 'Operations & Supply Chain', category: 'Operations', level: 2, requiredXp: 750, prerequisites: ['biz-2'], description: 'Lean manufacturing, inventory management, JIT, Bottleneck Theory.', icon: 'Truck', unlocked: false, mastered: false },
  { id: 'biz-4', stream: 'Executive City', name: 'Venture Capital & Pitch Strategy', category: 'Leadership', level: 3, requiredXp: 1400, prerequisites: ['biz-2', 'biz-3'], description: 'Cap tables, term sheets, dilution, growth hacking, and governance.', icon: 'Crown', unlocked: false, mastered: false },

  // Data Realm Skill Tree
  { id: 'data-1', stream: 'Data Realm', name: 'Descriptive Statistics', category: 'Statistics', level: 1, requiredXp: 0, prerequisites: [], description: 'Mean, median, standard deviation, interquartile range, skewness.', icon: 'BarChart2', unlocked: true, mastered: true },
  { id: 'data-2', stream: 'Data Realm', name: 'Pandas & NumPy Wrangling', category: 'Data Analysis', level: 1, requiredXp: 300, prerequisites: ['data-1'], description: 'Vectorized arrays, aggregations, filtering, handling null values.', icon: 'Table', unlocked: true, mastered: false },
  { id: 'data-3', stream: 'Data Realm', name: 'Hypothesis Testing & P-Values', category: 'Statistics', level: 2, requiredXp: 700, prerequisites: ['data-1', 'data-2'], description: 'T-tests, ANOVA, Chi-Square, Type I & Type II error probabilities.', icon: 'Sparkles', unlocked: false, mastered: false },
  { id: 'data-4', stream: 'Data Realm', name: 'Supervised Machine Learning', category: 'Machine Learning', level: 3, requiredXp: 1300, prerequisites: ['data-2', 'data-3'], description: 'Linear/Logistic regression, Decision Trees, Random Forests, XGBoost.', icon: 'BrainCircuit', unlocked: false, mastered: false }
];
