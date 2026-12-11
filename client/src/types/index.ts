// MINECRAFT EDU — Core Types

export type AcademicStream = 
  | 'BCA' 
  | 'MCA' 
  | 'BTech' 
  | 'Computer Science' 
  | 'Cybersecurity' 
  | 'BCom' 
  | 'BBA' 
  | 'MBA' 
  | 'Data Analytics' 
  | 'Data Science' 
  | 'Artificial Intelligence' 
  | 'Finance' 
  | 'Economics' 
  | 'BSc' 
  | 'Humanities' 
  | 'Law' 
  | 'Other';

export type CharacterClassId = 
  | 'the-shadow' 
  | 'the-architect' 
  | 'the-sovereign' 
  | 'the-oracle' 
  | 'the-merchant' 
  | 'the-alchemist';

export type RankTier = 
  | 'Iron' 
  | 'Bronze' 
  | 'Silver' 
  | 'Gold' 
  | 'Platinum' 
  | 'Diamond' 
  | 'Ascendant' 
  | 'Legend'
  | 'Mythic'
  | 'Nexora Elite'
  | 'Minecraft Legend'
  | 'Edu Overlord';

export interface CharacterClass {
  id: CharacterClassId;
  name: string;
  specialisation: string;
  description: string;
  lore: string;
  avatar: string;
  primaryColor: string;
  stats: {
    intellect: number;
    agility: number;
    defense: number;
    strategy: number;
  };
  skills: {
    name: string;
    type: 'Passive' | 'Active' | 'Ultimate';
    description: string;
    icon: string;
  }[];
  unlockableOutfits: {
    id: string;
    name: string;
    rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
    cost: number;
    preview: string;
  }[];
}

export interface AICompanion {
  id: 'kael' | 'lyra' | 'axel' | 'seraphina' | 'riven';
  name: string;
  title: string;
  specialisation: string;
  personality: string;
  avatar: string;
  color: string;
  voiceStyle: string;
  bio: string;
  greeting: string;
  systemPrompt: string;
  affinityLevel: number;
  unlockedChapters: number;
  sampleTopics: string[];
}

export interface AcademicWorld {
  id: string;
  name: string;
  code: string;
  theme: string;
  tagline: string;
  status: 'active' | 'upcoming';
  banner: string;
  accentColor: string;
  targetStreams: AcademicStream[];
  subjects: {
    id: string;
    name: string;
    icon: string;
    topicsCount: number;
    level: 'Beginner' | 'Intermediate' | 'Advanced';
  }[];
  games: {
    id: string;
    title: string;
    type: string;
    difficulty: 'Easy' | 'Medium' | 'Hard' | 'Master';
    rewardXp: number;
    rewardCoins: number;
    thumbnail: string;
    route: string;
    description: string;
  }[];
  missionsCount: number;
}

export interface UserProfile {
  id: string;
  username: string;
  email?: string;
  avatar: string;
  title: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  nexCoins: number; // Edu Emeralds / MineCoins
  eduEmeralds?: number;
  rank: RankTier;
  stream: AcademicStream;
  characterClass: CharacterClassId;
  companionId: AICompanion['id'];
  learningGoals: string[];
  difficulty: 'Novice' | 'Challenger' | 'Grandmaster';
  streakDays: number;
  completedMissions: string[];
  completedGames: string[];
  unlockedAchievements: string[];
  inventory: string[];
  equippedOutfit?: string;
  equippedBadge?: string;
  equippedTheme?: string;
  stats: {
    totalStudyMinutes: number;
    questionsAnswered: number;
    accuracyPercent: number;
    codingChallengesSolved: number;
    pvpWins: number;
    pvpLosses: number;
  };
  createdAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'Progression' | 'Coding' | 'Cyber' | 'Finance' | 'Analytics' | 'Social';
  rewardXp: number;
  rewardCoins: number;
  unlockedAt?: string;
}

export interface StoryMission {
  id: string;
  chapter: number;
  title: string;
  worldId: string;
  synopsis: string;
  briefing: string[];
  dialogues: {
    speaker: string;
    avatar: string;
    text: string;
  }[];
  objectives: string[];
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  }[];
  bossChallenge?: {
    name: string;
    hp: number;
    questions: {
      question: string;
      codeSnippet?: string;
      options: string[];
      correctIndex: number;
      damage: number;
      explanation: string;
    }[];
  };
  rewardXp: number;
  rewardCoins: number;
}

export interface MarketplaceItem {
  id: string;
  name: string;
  category: 'Outfit' | 'Avatar' | 'Profile Frame' | 'Theme' | 'Pet';
  price: number;
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  description: string;
  icon: string;
  color: string;
}

export interface SkillNode {
  id: string;
  stream: string;
  name: string;
  category: string;
  level: number;
  requiredXp: number;
  prerequisites: string[];
  description: string;
  icon: string;
  unlocked: boolean;
  mastered: boolean;
}
