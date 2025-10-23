import React, { useEffect, useRef, useState } from 'react';
import { useGameStore } from '@/stores/gameStore';
import { ArrowLeft, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import BattleGame from '@/game/BattleGame';

const BattleScreen: React.FC = () => {
  const gameRef = useRef<HTMLDivElement>(null);
  const battleGameRef = useRef<BattleGame | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  const {
    player,
    opponent,
    elixir,
    maxElixir,
    timeRemaining,
    selectedCard,
    setSelectedCard,
    setGamePhase,
    pauseGame,
    resumeGame,
  } = useGameStore();

  useEffect(() => {
    if (gameRef.current && !battleGameRef.current) {
      battleGameRef.current = new BattleGame(gameRef.current);
      battleGameRef.current.start();
    }

    return () => {
      if (battleGameRef.current) {
        battleGameRef.current.destroy();
        battleGameRef.current = null;
      }
    };
  }, []);

  const handlePause = () => {
    if (isPaused) {
      resumeGame();
      battleGameRef.current?.resume();
    } else {
      pauseGame();
      battleGameRef.current?.pause();
    }
    setIsPaused(!isPaused);
  };

  const handleMute = () => {
    setIsMuted(!isMuted);
    battleGameRef.current?.setMuted(!isMuted);
  };

  const handleBackToMenu = () => {
    if (battleGameRef.current) {
      battleGameRef.current.destroy();
      battleGameRef.current = null;
    }
    setGamePhase('menu');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col">
      {/* Top HUD */}
      <div className="flex justify-between items-center p-4 bg-slate-800/80 backdrop-blur-sm border-b border-slate-700">
        {/* Left Side - Player Info */}
        <div className="flex items-center space-x-6">
          <button
            onClick={handleBackToMenu}
            className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Menu</span>
          </button>
          
          <div className="text-white">
            <h2 className="text-xl font-bold">{player.name}</h2>
            <p className="text-sm text-gray-400">Level {player.level}</p>
          </div>
          
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-500">{player.trophies}</div>
            <div className="text-xs text-gray-400">Trophies</div>
          </div>
        </div>

        {/* Center - Timer */}
        <div className="text-center">
          <div className="text-3xl font-bold text-white font-mono">
            {formatTime(timeRemaining)}
          </div>
          <div className="text-sm text-gray-400">Time Remaining</div>
        </div>

        {/* Right Side - Controls */}
        <div className="flex items-center space-x-4">
          <button
            onClick={handleMute}
            className="p-2 text-white hover:text-purple-400 transition-colors"
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
          </button>
          
          <button
            onClick={handlePause}
            className="p-2 text-white hover:text-purple-400 transition-colors"
          >
            {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Game Area */}
      <div className="flex-1 relative">
        {/* Battle Field */}
        <div 
          ref={gameRef}
          className="w-full h-full"
          style={{ minHeight: '600px' }}
        />
        
        {/* Elixir Bar */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-full px-6 py-2 border border-slate-700">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xs font-bold">E</span>
              </div>
              <div className="text-white font-bold">
                {elixir}/{maxElixir}
              </div>
              <div className="w-32 bg-slate-700 rounded-full h-2">
                <div 
                  className="elixir-bar"
                  style={{ width: `${(elixir / maxElixir) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Player Health */}
        <div className="absolute bottom-4 left-4">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-slate-700">
            <div className="text-white font-bold mb-1">Your Health</div>
            <div className="w-32 bg-slate-700 rounded-full h-2">
              <div 
                className="health-bar"
                style={{ width: `${(player.health / player.maxHealth) * 100}%` }}
              />
            </div>
            <div className="text-white text-sm mt-1">{player.health}/{player.maxHealth}</div>
          </div>
        </div>

        {/* Opponent Health */}
        <div className="absolute top-4 right-4">
          <div className="bg-slate-800/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-slate-700">
            <div className="text-white font-bold mb-1">{opponent.name}</div>
            <div className="w-32 bg-slate-700 rounded-full h-2">
              <div 
                className="health-bar"
                style={{ width: `${(opponent.health / opponent.maxHealth) * 100}%` }}
              />
            </div>
            <div className="text-white text-sm mt-1">{opponent.health}/{opponent.maxHealth}</div>
          </div>
        </div>
      </div>

      {/* Bottom HUD - Hand */}
      <div className="bg-slate-800/80 backdrop-blur-sm border-t border-slate-700 p-4">
        <div className="flex justify-center space-x-4">
          {player.hand.map((card, index) => (
            <div
              key={`${card.id}-${index}`}
              className={`character-card w-24 h-32 cursor-pointer transition-all duration-300 ${
                selectedCard?.id === card.id ? 'ring-2 ring-purple-500 scale-110' : ''
              } ${
                elixir < card.cost ? 'opacity-50 cursor-not-allowed' : 'hover:scale-105'
              }`}
              onClick={() => {
                if (elixir >= card.cost) {
                  setSelectedCard(card);
                }
              }}
            >
              <div className="text-center h-full flex flex-col justify-between p-2">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto flex items-center justify-center text-white font-bold text-lg">
                  {card.name.charAt(0)}
                </div>
                <div>
                  <div className="text-xs font-bold text-white truncate">{card.name}</div>
                  <div className="text-xs text-gray-400">{card.series}</div>
                  <div className="flex justify-between text-xs mt-1">
                    <span className="text-purple-400">{card.cost}</span>
                    <span className="text-red-400">{card.damage}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BattleScreen;