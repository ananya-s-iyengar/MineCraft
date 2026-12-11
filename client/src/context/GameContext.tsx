import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile, RankTier, AICompanion, Achievement } from '../types';
import { MOCK_ACHIEVEMENTS, MOCK_COMPANIONS } from '../data/mockData';
import { sounds } from '../services/soundService';

interface ChatMessage {
  id: string;
  sender: 'user' | 'companion';
  text: string;
  timestamp: string;
}

interface GameContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  loginDemo: (stream?: string) => void;
  registerUser: (userData: Partial<UserProfile>) => void;
  updateUser: (updates: Partial<UserProfile>) => void;
  logout: () => void;
  addXp: (amount: number, reason?: string) => void;
  addNexCoins: (amount: number, reason?: string) => void;
  spendNexCoins: (amount: number) => boolean;
  unlockAchievement: (achievementId: string) => void;
  completeGame: (gameId: string, earnedXp: number, earnedCoins: number) => void;
  completeMission: (missionId: string, earnedXp: number, earnedCoins: number) => void;
  buyMarketItem: (itemId: string, price: number) => boolean;
  equipItem: (itemId: string, category: string) => void;
  // Companion Chat
  activeCompanionId: AICompanion['id'];
  setActiveCompanionId: (id: AICompanion['id']) => void;
  companionMessages: Record<string, ChatMessage[]>;
  sendMessageToCompanion: (companionId: string, text: string) => Promise<void>;
  clearCompanionChat: (companionId: string) => void;
  // Audio & Settings
  isAudioMuted: boolean;
  toggleAudioMute: () => void;
  isBgmPlaying: boolean;
  toggleBgm: () => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  llmApiKey: string;
  setLlmApiKey: (key: string) => void;
  // Mobile / Desktop View Mode
  deviceView: 'mobile' | 'desktop';
  setDeviceView: (mode: 'mobile' | 'desktop') => void;
  mobileOrientation: 'portrait' | 'landscape';
  toggleOrientation: () => void;
  // Notifications
  notifications: { id: string; title: string; message: string; type: 'xp' | 'coin' | 'level' | 'achievement' | 'info' }[];
  dismissNotification: (id: string) => void;
}

const DEFAULT_USER: UserProfile = {
  id: 'edu-player-001',
  username: 'AlexCrafts',
  email: 'builder@minecraft.edu',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
  title: 'Master Architect • Speedrunner',
  level: 5,
  xp: 1850,
  xpToNextLevel: 2500,
  nexCoins: 1250,
  rank: 'Gold',
  stream: 'BTech',
  characterClass: 'the-architect',
  companionId: 'kael',
  learningGoals: ['Master Data Structures', 'Build Full-Stack Microservices', 'Prepare for Tech Interviews'],
  difficulty: 'Challenger',
  streakDays: 5,
  completedMissions: ['ch1-m1'],
  completedGames: ['code-combat'],
  unlockedAchievements: ['first-mission', 'python-prodigy'],
  inventory: ['theme-synthwave-80', 'frame-cyber-glitch'],
  equippedOutfit: 'arch-matrix',
  equippedBadge: 'first-mission',
  equippedTheme: 'theme-synthwave-80',
  stats: {
    totalStudyMinutes: 380,
    questionsAnswered: 84,
    accuracyPercent: 91.5,
    codingChallengesSolved: 19,
    pvpWins: 7,
    pvpLosses: 2,
  },
  createdAt: '2026-11-01',
};

const GameContext = createContext<GameContextType | undefined>(undefined);

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('minecraft_edu_user') || localStorage.getItem('nexora_user');
    return saved ? JSON.parse(saved) : DEFAULT_USER;
  });

  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(() => {
    return localStorage.getItem('nexora_muted') === 'true';
  });

  const [isBgmPlaying, setIsBgmPlaying] = useState<boolean>(false);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    return localStorage.getItem('nexora_reduced_motion') === 'true';
  });

  const [llmApiKey, setLlmApiKeyState] = useState<string>(() => {
    return localStorage.getItem('nexora_llm_key') || '';
  });

  const [deviceView, setDeviceViewState] = useState<'mobile' | 'desktop'>(() => {
    const saved = localStorage.getItem('nexora_device_view');
    return (saved === 'desktop' || saved === 'mobile') ? saved : 'mobile';
  });

  const [mobileOrientation, setMobileOrientation] = useState<'portrait' | 'landscape'>('portrait');

  const setDeviceView = (mode: 'mobile' | 'desktop') => {
    setDeviceViewState(mode);
    localStorage.setItem('nexora_device_view', mode);
    sounds.playClick();
  };

  const toggleOrientation = () => {
    sounds.playClick();
    setMobileOrientation(prev => prev === 'portrait' ? 'landscape' : 'portrait');
  };

  const [activeCompanionId, setActiveCompanionId] = useState<AICompanion['id']>('kael');

  const [companionMessages, setCompanionMessages] = useState<Record<string, ChatMessage[]>>(() => {
    const saved = localStorage.getItem('nexora_companion_chats');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        // fallback
      }
    }
    return {
      kael: [
        {
          id: '1',
          sender: 'companion',
          text: "Systems online, Cadet. Ready to write clean code and fortify cyber perimeters. What challenge shall we tackle?",
          timestamp: '10:00 AM'
        }
      ],
      lyra: [
        {
          id: '1',
          sender: 'companion',
          text: "The data streams are calm today. Which probability theorem or neural model shall we explore?",
          timestamp: '10:00 AM'
        }
      ],
      axel: [
        {
          id: '1',
          sender: 'companion',
          text: "Markets are moving fast. Let's analyze our venture strategy and optimize our financial balances.",
          timestamp: '10:00 AM'
        }
      ],
      seraphina: [
        {
          id: '1',
          sender: 'companion',
          text: "Welcome back, scholar. Let us organize your syllabus notes and master your upcoming examinations.",
          timestamp: '10:00 AM'
        }
      ],
      riven: [
        {
          id: '1',
          sender: 'companion',
          text: "Hey! Ready to optimize those backend algorithms and deploy some distributed clusters?",
          timestamp: '10:00 AM'
        }
      ]
    };
  });

  const [notifications, setNotifications] = useState<{ id: string; title: string; message: string; type: 'xp' | 'coin' | 'level' | 'achievement' | 'info' }[]>([]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('minecraft_edu_user', JSON.stringify(user));
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('minecraft_edu_companion_chats', JSON.stringify(companionMessages));
  }, [companionMessages]);

  const addNotification = (title: string, message: string, type: 'xp' | 'coin' | 'level' | 'achievement' | 'info') => {
    const id = Date.now().toString() + Math.random().toString();
    setNotifications(prev => [...prev.slice(-4), { id, title, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4500);
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const setLlmApiKey = (key: string) => {
    setLlmApiKeyState(key);
    localStorage.setItem('nexora_llm_key', key);
    addNotification('API Key Configured', 'Custom LLM inference endpoint updated.', 'info');
  };

  const toggleAudioMute = () => {
    const next = !isAudioMuted;
    setIsAudioMuted(next);
    sounds.setMuted(next);
    localStorage.setItem('nexora_muted', String(next));
  };

  const toggleBgm = () => {
    const state = sounds.toggleBgm();
    setIsBgmPlaying(state);
  };

  const calculateRank = (level: number): RankTier => {
    if (level >= 30) return 'Minecraft Legend';
    if (level >= 25) return 'Mythic';
    if (level >= 20) return 'Legend';
    if (level >= 16) return 'Ascendant';
    if (level >= 12) return 'Diamond';
    if (level >= 9) return 'Platinum';
    if (level >= 6) return 'Gold';
    if (level >= 4) return 'Silver';
    if (level >= 2) return 'Bronze';
    return 'Iron';
  };

  const addXp = (amount: number, reason?: string) => {
    if (!user) return;
    sounds.playSuccess();
    const newXp = user.xp + amount;
    let newLevel = user.level;
    let nextThreshold = user.xpToNextLevel;
    let leveledUp = false;

    while (newXp >= nextThreshold) {
      newLevel += 1;
      nextThreshold = Math.floor(nextThreshold * 1.4);
      leveledUp = true;
    }

    const newRank = calculateRank(newLevel);

    if (leveledUp) {
      sounds.playLevelUp();
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });
      addNotification('LEVEL UP!', `You reached Level ${newLevel}! Rank updated to ${newRank}.`, 'level');
    } else {
      addNotification(`+${amount} XP`, reason || 'Knowledge gained in the metaverse', 'xp');
    }

    setUser(prev => prev ? {
      ...prev,
      xp: newXp,
      level: newLevel,
      xpToNextLevel: nextThreshold,
      rank: newRank,
      stats: {
        ...prev.stats,
        totalStudyMinutes: prev.stats.totalStudyMinutes + 10,
      }
    } : null);
  };

  const addNexCoins = (amount: number, reason?: string) => {
    if (!user) return;
    sounds.playSuccess();
    setUser(prev => prev ? {
      ...prev,
      nexCoins: prev.nexCoins + amount,
    } : null);
    addNotification(`+${amount} Edu Emeralds 💎`, reason || 'Gems earned from building & questing', 'coin');
  };

  const spendNexCoins = (amount: number): boolean => {
    if (!user || user.nexCoins < amount) {
      sounds.playError();
      addNotification('Need More Emeralds 💎', 'Stack more emeralds by grinding educational quests & mini-games!', 'info');
      return false;
    }
    sounds.playClick();
    setUser(prev => prev ? {
      ...prev,
      nexCoins: prev.nexCoins - amount,
    } : null);
    return true;
  };

  const unlockAchievement = (achievementId: string) => {
    if (!user || user.unlockedAchievements.includes(achievementId)) return;
    const ach = MOCK_ACHIEVEMENTS.find(a => a.id === achievementId);
    if (!ach) return;

    sounds.playLevelUp();
    confetti({ particleCount: 80, spread: 60 });
    setUser(prev => prev ? {
      ...prev,
      unlockedAchievements: [...prev.unlockedAchievements, achievementId],
      xp: prev.xp + ach.rewardXp,
      nexCoins: prev.nexCoins + ach.rewardCoins,
    } : null);

    addNotification('ACHIEVEMENT UNLOCKED!', `${ach.title} — +${ach.rewardXp} XP & +${ach.rewardCoins} Coins`, 'achievement');
  };

  const completeGame = (gameId: string, earnedXp: number, earnedCoins: number) => {
    if (!user) return;
    const isFirstTime = !user.completedGames.includes(gameId);
    setUser(prev => prev ? {
      ...prev,
      completedGames: isFirstTime ? [...prev.completedGames, gameId] : prev.completedGames,
      stats: {
        ...prev.stats,
        questionsAnswered: prev.stats.questionsAnswered + 5,
        codingChallengesSolved: prev.stats.codingChallengesSolved + 1,
      }
    } : null);
    addXp(earnedXp, `Completed ${gameId}`);
    addNexCoins(earnedCoins, `Game victory reward`);
  };

  const completeMission = (missionId: string, earnedXp: number, earnedCoins: number) => {
    if (!user) return;
    const isFirst = !user.completedMissions.includes(missionId);
    setUser(prev => prev ? {
      ...prev,
      completedMissions: isFirst ? [...prev.completedMissions, missionId] : prev.completedMissions,
    } : null);
    addXp(earnedXp, `Completed Story Mission`);
    addNexCoins(earnedCoins, `Mission objective bounty`);
    unlockAchievement('first-mission');
  };

  const buyMarketItem = (itemId: string, price: number): boolean => {
    if (!user) return false;
    if (user.inventory.includes(itemId)) {
      addNotification('Already Owned', 'You already own this item in your inventory.', 'info');
      return false;
    }
    if (spendNexCoins(price)) {
      setUser(prev => prev ? {
        ...prev,
        inventory: [...prev.inventory, itemId],
      } : null);
      addNotification('Item Purchased!', 'Added to your inventory. You can equip it anytime.', 'coin');
      return true;
    }
    return false;
  };

  const equipItem = (itemId: string, category: string) => {
    if (!user) return;
    sounds.playClick();
    setUser(prev => {
      if (!prev) return null;
      if (category === 'Outfit') {
        return { ...prev, equippedOutfit: itemId };
      } else if (category === 'Profile Frame') {
        return { ...prev, equippedBadge: itemId };
      } else if (category === 'Theme') {
        return { ...prev, equippedTheme: itemId };
      }
      return prev;
    });
    addNotification('Item Equipped', `Your avatar has equipped this item!`, 'info');
  };

  const loginDemo = (stream: string = 'BTech') => {
    sounds.playSuccess();
    const demoUser: UserProfile = {
      ...DEFAULT_USER,
      stream: stream as any,
      id: 'demo-' + Date.now(),
      username: 'EduCraftPioneer',
    };
    setUser(demoUser);
    addNotification('Speedrun Demo Activated 🔥', `Welcome to Minecraft Edu! Exploring as ${stream} Pioneer.`, 'info');
  };

  const registerUser = (userData: Partial<UserProfile>) => {
    sounds.playLevelUp();
    const newUser: UserProfile = {
      ...DEFAULT_USER,
      id: 'user-' + Date.now(),
      ...userData,
    };
    setUser(newUser);
    addNotification('Character Minted! ✨', 'Your Minecraft Edu metaverse grind starts now — no cap!', 'level');
  };

  const updateUser = (updates: Partial<UserProfile>) => {
    setUser(prev => prev ? { ...prev, ...updates } : null);
  };

  const logout = () => {
    sounds.playClick();
    setUser(null);
    localStorage.removeItem('nexora_user');
  };

  const sendMessageToCompanion = async (companionId: string, text: string) => {
    sounds.playClick();
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setCompanionMessages(prev => ({
      ...prev,
      [companionId]: [...(prev[companionId] || []), userMsg]
    }));

    // Generate intelligent simulated response or call configured LLM API
    const companion = MOCK_COMPANIONS.find(c => c.id === companionId) || MOCK_COMPANIONS[0];

    setTimeout(() => {
      sounds.playSuccess();
      let reply = "";
      const lower = text.toLowerCase();

      if (companionId === 'kael') {
        if (lower.includes('code') || lower.includes('python') || lower.includes('bug')) {
          reply = `Analyzing telemetry: In Python, remember that list indices are 0-based, and mutable default arguments retain state across invocations. Always use \`def fn(arg=None):\` with \`if arg is None: arg = []\`. What specific error trace are you seeing?`;
        } else if (lower.includes('hack') || lower.includes('security') || lower.includes('defense') || lower.includes('cyber')) {
          reply = `Perimeter report: Defending against injection requires parameterized prepared statements, strict input whitelisting, and least-privilege database roles. Never concatenate user strings into raw SQL!`;
        } else {
          reply = `Tactical insight received, Cadet. Your focus is sharp. To master this concept, let's break it down into preconditions, invariant logic, and postconditions. What is your current hypothesis?`;
        }
      } else if (companionId === 'lyra') {
        if (lower.includes('data') || lower.includes('stats') || lower.includes('p-value')) {
          reply = `The probability distribution speaks clearly. Remember, a p-value is the probability of observing data at least as extreme as ours, assuming the Null Hypothesis (H₀) is true. It is NOT the probability that H₀ is false!`;
        } else if (lower.includes('ml') || lower.includes('model') || lower.includes('overfit')) {
          reply = `To prevent neural overfitting, consider adding Dropout layers (e.g. rate=0.2), L2 weight decay, and k-fold cross-validation. Let the loss curves guide your regularization.`;
        } else {
          reply = `A fascinating inquiry. Behind every pattern in this universe lies an elegant mathematical symmetry. Shall we analyze the underlying variables together?`;
        }
      } else if (companionId === 'axel') {
        if (lower.includes('startup') || lower.includes('money') || lower.includes('finance') || lower.includes('revenue')) {
          reply = `Rule #1 in venture economics: Ensure your Customer Lifetime Value (LTV) is at least 3x your Customer Acquisition Cost (CAC), with a payback period under 12 months. What is your current unit margin?`;
        } else {
          reply = `Strategic thinking is your greatest asset. In corporate governance, prioritize strategic alignment, clear KPI ownership, and agile resource allocation. What's our next milestone?`;
        }
      } else if (companionId === 'seraphina') {
        if (lower.includes('exam') || lower.includes('study') || lower.includes('syllabus') || lower.includes('notes')) {
          reply = `Let us activate your memory palace! Break the syllabus into 3 priority tiers: high-yield foundational concepts, application case studies, and rapid flashcard recall. Consistency triumphs over cramming.`;
        } else {
          reply = `Patience and disciplined reflection will unlock any academic discipline. Take confidence in how far you have already progressed. How can I assist your revision right now?`;
        }
      } else {
        reply = `Systems are compiling at maximum efficiency! In software architecture, always favor loose coupling and high cohesion. Let's test this in the sandbox!`;
      }

      const compMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        sender: 'companion',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setCompanionMessages(prev => ({
        ...prev,
        [companionId]: [...(prev[companionId] || []), compMsg]
      }));

      addXp(15, `Consulted ${companion.name}`);
    }, 600);
  };

  const clearCompanionChat = (companionId: string) => {
    setCompanionMessages(prev => ({
      ...prev,
      [companionId]: []
    }));
  };

  return (
    <GameContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loginDemo,
        registerUser,
        updateUser,
        logout,
        addXp,
        addNexCoins,
        spendNexCoins,
        unlockAchievement,
        completeGame,
        completeMission,
        buyMarketItem,
        equipItem,
        activeCompanionId,
        setActiveCompanionId,
        companionMessages,
        sendMessageToCompanion,
        clearCompanionChat,
        isAudioMuted,
        toggleAudioMute,
        isBgmPlaying,
        toggleBgm,
        reducedMotion,
        setReducedMotion: (val) => {
          setReducedMotion(val);
          localStorage.setItem('nexora_reduced_motion', String(val));
        },
        llmApiKey,
        setLlmApiKey,
        deviceView,
        setDeviceView,
        mobileOrientation,
        toggleOrientation,
        notifications,
        dismissNotification,
      }}
    >
      {children}
    </GameContext.Provider>
  );
};

export const useGame = (): GameContextType => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
};
