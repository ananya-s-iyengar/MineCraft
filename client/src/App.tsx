import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider } from './context/GameContext';
import { AppLayout } from './components/common/AppLayout';

// Pages
import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/auth/LoginPage';
import { RegisterPage } from './pages/auth/RegisterPage';
import { OnboardingPage } from './pages/auth/OnboardingPage';
import { DashboardPage } from './pages/DashboardPage';
import { UniverseMapPage } from './pages/UniverseMapPage';
import { WorldsPage } from './pages/WorldsPage';
import { WorldDetailPage } from './pages/WorldDetailPage';
import { CharactersPage } from './pages/CharactersPage';
import { CompanionsPage } from './pages/CompanionsPage';
import { GamesHubPage } from './pages/GamesHubPage';
import { StoryModePage } from './pages/StoryModePage';
import { ArenaPage } from './pages/ArenaPage';
import { StudyCentrePage } from './pages/StudyCentrePage';
import { ExamModePage } from './pages/ExamModePage';
import { CareerHubPage } from './pages/CareerHubPage';
import { SkillTreePage } from './pages/SkillTreePage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { GuildsPage } from './pages/GuildsPage';
import { CreatorStudioPage } from './pages/CreatorStudioPage';
import { MarketplacePage } from './pages/MarketplacePage';
import { InventoryPage } from './pages/InventoryPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { AdminPortalPage } from './pages/AdminPortalPage';

// 8 Playable Mini-Games
import { CodeCombatGame } from './pages/games/CodeCombatGame';
import { SQLEscapeGame } from './pages/games/SQLEscapeGame';
import { AccountingDetectiveGame } from './pages/games/AccountingDetectiveGame';
import { StartupTycoonGame } from './pages/games/StartupTycoonGame';
import { DataDetectiveGame } from './pages/games/DataDetectiveGame';
import { CyberDefenceGame } from './pages/games/CyberDefenceGame';
import { AlgorithmArenaGame } from './pages/games/AlgorithmArenaGame';
import { MarketingWarsGame } from './pages/games/MarketingWarsGame';

export const App: React.FC = () => {
  return (
    <GameProvider>
      <Router>
        <Routes>
          {/* Public / Landing layout (without sidebar) */}
          <Route element={<AppLayout showSidebar={false} />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
          </Route>

          {/* Full App Navigation with Sidebar */}
          <Route element={<AppLayout showSidebar={true} />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/universe" element={<UniverseMapPage />} />
            
            {/* Worlds */}
            <Route path="/worlds" element={<WorldsPage />} />
            <Route path="/worlds/:worldId" element={<WorldDetailPage />} />

            {/* Characters & Companions */}
            <Route path="/characters" element={<CharactersPage />} />
            <Route path="/companions" element={<CompanionsPage />} />

            {/* Games Hub & 8 Playable Mini-Games */}
            <Route path="/games" element={<GamesHubPage />} />
            <Route path="/games/code-combat" element={<CodeCombatGame />} />
            <Route path="/games/sql-escape" element={<SQLEscapeGame />} />
            <Route path="/games/accounting-detective" element={<AccountingDetectiveGame />} />
            <Route path="/games/startup-tycoon" element={<StartupTycoonGame />} />
            <Route path="/games/data-detective" element={<DataDetectiveGame />} />
            <Route path="/games/cyber-defence" element={<CyberDefenceGame />} />
            <Route path="/games/algorithm-arena" element={<AlgorithmArenaGame />} />
            <Route path="/games/marketing-wars" element={<MarketingWarsGame />} />

            {/* Story Campaign & Missions */}
            <Route path="/story" element={<StoryModePage />} />
            <Route path="/missions" element={<StoryModePage />} />

            {/* Academic Modes */}
            <Route path="/arena" element={<ArenaPage />} />
            <Route path="/study" element={<StudyCentrePage />} />
            <Route path="/exams" element={<ExamModePage />} />
            <Route path="/career" element={<CareerHubPage />} />
            <Route path="/skill-tree" element={<SkillTreePage />} />

            {/* Community, Marketplace & Analytics */}
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/guilds" element={<GuildsPage />} />
            <Route path="/creator-studio" element={<CreatorStudioPage />} />
            <Route path="/marketplace" element={<MarketplacePage />} />
            <Route path="/inventory" element={<InventoryPage />} />
            <Route path="/achievements" element={<AchievementsPage />} />
            <Route path="/analytics" element={<AnalyticsPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/admin" element={<AdminPortalPage />} />
          </Route>

          {/* Fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </GameProvider>
  );
};

export default App;
