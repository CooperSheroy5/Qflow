import React from 'react';
import { useGameStore } from '@/stores/gameStore';
import { Trophy, RotateCcw, Home, Star } from 'lucide-react';

const BattleEndScreen: React.FC = () => {
  const { setGamePhase, resetGame } = useGameStore();
  
  // Mock battle result - in a real implementation, this would come from the game state
  const battleResult = {
    winner: 'player' as const,
    reason: 'tower-destroyed' as const,
    trophiesGained: 25,
    experienceGained: 100,
    coinsGained: 50,
    newCards: [] as any[],
  };

  const handlePlayAgain = () => {
    resetGame();
    setGamePhase('matchmaking');
  };

  const handleBackToMenu = () => {
    resetGame();
    setGamePhase('menu');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 bg-slate-800/50 backdrop-blur-sm rounded-3xl p-8 border border-slate-700 max-w-md w-full">
        {/* Result Header */}
        <div className="text-center mb-8">
          {battleResult.winner === 'player' ? (
            <div className="mb-4">
              <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-4 animate-bounce" />
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-2">
                VICTORY!
              </h1>
              <p className="text-gray-300">You defeated your opponent!</p>
            </div>
          ) : (
            <div className="mb-4">
              <div className="w-20 h-20 bg-red-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-4xl">💀</span>
              </div>
              <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500 mb-2">
                DEFEAT
              </h1>
              <p className="text-gray-300">Better luck next time!</p>
            </div>
          )}
        </div>

        {/* Rewards */}
        <div className="space-y-4 mb-8">
          <h3 className="text-xl font-bold text-white text-center mb-4">Rewards</h3>
          
          <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Trophy className="w-6 h-6 text-yellow-500" />
              <span className="text-white font-medium">Trophies</span>
            </div>
            <span className="text-yellow-500 font-bold text-lg">
              +{battleResult.trophiesGained}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <Star className="w-6 h-6 text-blue-500" />
              <span className="text-white font-medium">Experience</span>
            </div>
            <span className="text-blue-500 font-bold text-lg">
              +{battleResult.experienceGained}
            </span>
          </div>

          <div className="flex items-center justify-between p-4 bg-slate-700/50 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 bg-yellow-600 rounded-full flex items-center justify-center">
                <span className="text-xs font-bold text-white">¥</span>
              </div>
              <span className="text-white font-medium">Coins</span>
            </div>
            <span className="text-yellow-500 font-bold text-lg">
              +{battleResult.coinsGained}
            </span>
          </div>
        </div>

        {/* New Cards */}
        {battleResult.newCards.length > 0 && (
          <div className="mb-8">
            <h3 className="text-xl font-bold text-white text-center mb-4">New Cards!</h3>
            <div className="grid grid-cols-2 gap-4">
              {battleResult.newCards.map((card, index) => (
                <div key={index} className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg p-4 text-center">
                  <div className="w-12 h-12 bg-white rounded-full mx-auto mb-2 flex items-center justify-center">
                    <span className="text-purple-600 font-bold text-lg">{card.name.charAt(0)}</span>
                  </div>
                  <p className="text-white font-bold text-sm">{card.name}</p>
                  <p className="text-purple-200 text-xs">{card.series}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-4">
          <button
            onClick={handlePlayAgain}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 flex items-center justify-center space-x-3"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Play Again</span>
          </button>

          <button
            onClick={handleBackToMenu}
            className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gray-500/25 flex items-center justify-center space-x-3"
          >
            <Home className="w-5 h-5" />
            <span>Back to Menu</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BattleEndScreen;