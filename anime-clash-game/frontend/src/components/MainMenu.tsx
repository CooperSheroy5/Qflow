import React from 'react';
import { useGameStore } from '@/stores/gameStore';
import { Play, Users, Settings, Trophy, Sword, Shield } from 'lucide-react';

const MainMenu: React.FC = () => {
  const setGamePhase = useGameStore((state) => state.setGamePhase);
  const player = useGameStore((state) => state.player);

  const handlePlay = () => {
    setGamePhase('matchmaking');
    // In a real implementation, this would start matchmaking
    setTimeout(() => {
      setGamePhase('battle');
    }, 2000);
  };

  const handleDeckBuilder = () => {
    setGamePhase('deck-building');
  };

  const handleSettings = () => {
    // TODO: Implement settings
    console.log('Settings clicked');
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center">
        {/* Game Title */}
        <div className="mb-12">
          <h1 className="text-6xl md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 mb-4">
            ANIME CLASH
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 font-light">
            Battle with your favorite anime characters
          </p>
        </div>

        {/* Player Stats */}
        <div className="mb-12 bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
          <div className="flex items-center justify-center space-x-8">
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Trophy className="w-6 h-6 text-yellow-500 mr-2" />
                <span className="text-2xl font-bold text-yellow-500">{player.trophies}</span>
              </div>
              <p className="text-sm text-gray-400">Trophies</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Shield className="w-6 h-6 text-blue-500 mr-2" />
                <span className="text-2xl font-bold text-blue-500">Level {player.level}</span>
              </div>
              <p className="text-sm text-gray-400">Player Level</p>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center mb-2">
                <Sword className="w-6 h-6 text-red-500 mr-2" />
                <span className="text-2xl font-bold text-red-500">0</span>
              </div>
              <p className="text-sm text-gray-400">Wins</p>
            </div>
          </div>
        </div>

        {/* Menu Buttons */}
        <div className="space-y-6 max-w-md mx-auto">
          <button
            onClick={handlePlay}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-8 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25 flex items-center justify-center space-x-3"
          >
            <Play className="w-6 h-6" />
            <span>Play Battle</span>
          </button>

          <button
            onClick={handleDeckBuilder}
            className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-8 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 flex items-center justify-center space-x-3"
          >
            <Users className="w-6 h-6" />
            <span>Deck Builder</span>
          </button>

          <button
            onClick={handleSettings}
            className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 text-white font-bold py-4 px-8 rounded-xl text-xl transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-gray-500/25 flex items-center justify-center space-x-3"
          >
            <Settings className="w-6 h-6" />
            <span>Settings</span>
          </button>
        </div>

        {/* Featured Characters */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-white mb-6">Featured Characters</h3>
          <div className="flex justify-center space-x-4">
            {['Naruto', 'Goku', 'Luffy', 'Eren', 'Tanjiro'].map((name, index) => (
              <div
                key={name}
                className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm transform hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
                style={{
                  animationDelay: `${index * 0.1}s`,
                }}
              >
                {name.charAt(0)}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 text-gray-500 text-sm">
        <p>© 2024 Anime Clash. All rights reserved.</p>
      </div>
    </div>
  );
};

export default MainMenu;