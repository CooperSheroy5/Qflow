import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useGameStore } from '@/stores/gameStore';
import MainMenu from '@/components/MainMenu';
import DeckBuilder from '@/components/DeckBuilder';
import BattleScreen from '@/components/BattleScreen';
import LoadingScreen from '@/components/LoadingScreen';
import BattleEndScreen from '@/components/BattleEndScreen';

function App() {
  const currentPhase = useGameStore((state) => state.currentPhase);

  const renderCurrentScreen = () => {
    switch (currentPhase) {
      case 'menu':
        return <MainMenu />;
      case 'deck-building':
        return <DeckBuilder />;
      case 'matchmaking':
        return <LoadingScreen message="Finding opponent..." />;
      case 'battle':
        return <BattleScreen />;
      case 'battle-end':
        return <BattleEndScreen />;
      case 'loading':
        return <LoadingScreen message="Loading..." />;
      default:
        return <MainMenu />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <Router>
        <Routes>
          <Route path="/" element={renderCurrentScreen()} />
          <Route path="/menu" element={<MainMenu />} />
          <Route path="/deck-builder" element={<DeckBuilder />} />
          <Route path="/battle" element={<BattleScreen />} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;