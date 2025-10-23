import React, { useState, useMemo } from 'react';
import { useGameStore } from '@/stores/gameStore';
import { animeCharacters } from '@/data/characters';
import { CharacterCard, CharacterRarity } from '@/types/game';
import { ArrowLeft, Plus, Minus, Check, X } from 'lucide-react';

const DeckBuilder: React.FC = () => {
  const { player, setPlayer } = useGameStore();
  const [selectedRarity, setSelectedRarity] = useState<CharacterRarity | 'all'>('all');
  const [selectedSeries, setSelectedSeries] = useState<string>('all');
  const [deckName, setDeckName] = useState('My Deck');

  const availableCharacters = useMemo(() => {
    return animeCharacters.filter(char => {
      const rarityMatch = selectedRarity === 'all' || char.rarity === selectedRarity;
      const seriesMatch = selectedSeries === 'all' || char.series === selectedSeries;
      return rarityMatch && seriesMatch;
    });
  }, [selectedRarity, selectedSeries]);

  const seriesList = useMemo(() => {
    const series = [...new Set(animeCharacters.map(char => char.series))];
    return series.sort();
  }, []);

  const addToDeck = (character: CharacterCard) => {
    if (player.deck.length >= 8) return;
    
    const newDeck = [...player.deck, character];
    setPlayer({ ...player, deck: newDeck });
  };

  const removeFromDeck = (index: number) => {
    const newDeck = player.deck.filter((_, i) => i !== index);
    setPlayer({ ...player, deck: newDeck });
  };

  const getRarityColor = (rarity: CharacterRarity) => {
    switch (rarity) {
      case 'common': return 'text-gray-400 border-gray-500';
      case 'rare': return 'text-blue-400 border-blue-500';
      case 'epic': return 'text-purple-400 border-purple-500';
      case 'legendary': return 'text-yellow-400 border-yellow-500';
      case 'mythic': return 'text-red-400 border-red-500';
      default: return 'text-gray-400 border-gray-500';
    }
  };

  const getRarityBg = (rarity: CharacterRarity) => {
    switch (rarity) {
      case 'common': return 'bg-gray-800/50';
      case 'rare': return 'bg-blue-800/50';
      case 'epic': return 'bg-purple-800/50';
      case 'legendary': return 'bg-yellow-800/50';
      case 'mythic': return 'bg-red-800/50';
      default: return 'bg-gray-800/50';
    }
  };

  const averageCost = useMemo(() => {
    if (player.deck.length === 0) return 0;
    const total = player.deck.reduce((sum, char) => sum + char.cost, 0);
    return (total / player.deck.length).toFixed(1);
  }, [player.deck]);

  const isDeckValid = player.deck.length === 8;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => useGameStore.getState().setGamePhase('menu')}
          className="flex items-center space-x-2 text-white hover:text-purple-400 transition-colors"
        >
          <ArrowLeft className="w-6 h-6" />
          <span>Back to Menu</span>
        </button>
        
        <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">
          Deck Builder
        </h1>
        
        <div className="text-right">
          <p className="text-white text-lg">Cards: {player.deck.length}/8</p>
          <p className="text-gray-400">Avg Cost: {averageCost}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Character Collection */}
        <div className="lg:col-span-2">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Character Collection</h2>
            
            {/* Filters */}
            <div className="flex flex-wrap gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Rarity</label>
                <select
                  value={selectedRarity}
                  onChange={(e) => setSelectedRarity(e.target.value as CharacterRarity | 'all')}
                  className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="all">All Rarities</option>
                  <option value="common">Common</option>
                  <option value="rare">Rare</option>
                  <option value="epic">Epic</option>
                  <option value="legendary">Legendary</option>
                  <option value="mythic">Mythic</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Series</label>
                <select
                  value={selectedSeries}
                  onChange={(e) => setSelectedSeries(e.target.value)}
                  className="bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                >
                  <option value="all">All Series</option>
                  {seriesList.map(series => (
                    <option key={series} value={series}>{series}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Character Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-h-96 overflow-y-auto">
              {availableCharacters.map((character) => (
                <div
                  key={character.id}
                  className={`character-card ${getRarityColor(character.rarity)} ${getRarityBg(character.rarity)} cursor-pointer`}
                  onClick={() => addToDeck(character)}
                >
                  <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full mx-auto mb-2 flex items-center justify-center text-white font-bold text-lg">
                      {character.name.charAt(0)}
                    </div>
                    <h3 className="font-bold text-sm mb-1">{character.name}</h3>
                    <p className="text-xs text-gray-400 mb-2">{character.series}</p>
                    <div className="flex justify-between text-xs">
                      <span>Cost: {character.cost}</span>
                      <span>HP: {character.health}</span>
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span>DMG: {character.damage}</span>
                      <span className="capitalize">{character.rarity}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Current Deck */}
        <div className="lg:col-span-1">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
            <h2 className="text-2xl font-bold text-white mb-6">Current Deck</h2>
            
            {/* Deck Name */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-300 mb-2">Deck Name</label>
              <input
                type="text"
                value={deckName}
                onChange={(e) => setDeckName(e.target.value)}
                className="w-full bg-slate-700 border border-slate-600 rounded-lg px-3 py-2 text-white"
                placeholder="Enter deck name"
              />
            </div>

            {/* Deck Cards */}
            <div className="space-y-3 mb-6 max-h-64 overflow-y-auto">
              {player.deck.map((character, index) => (
                <div
                  key={`${character.id}-${index}`}
                  className={`flex items-center justify-between p-3 rounded-lg ${getRarityBg(character.rarity)} border ${getRarityColor(character.rarity)}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                      {character.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm">{character.name}</p>
                      <p className="text-xs text-gray-400">Cost: {character.cost}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFromDeck(index)}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            {/* Deck Stats */}
            <div className="space-y-2 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Cards:</span>
                <span className="text-white">{player.deck.length}/8</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Average Cost:</span>
                <span className="text-white">{averageCost}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Total Cost:</span>
                <span className="text-white">{player.deck.reduce((sum, char) => sum + char.cost, 0)}</span>
              </div>
            </div>

            {/* Save Deck Button */}
            <button
              disabled={!isDeckValid}
              className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-300 ${
                isDeckValid
                  ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white transform hover:scale-105'
                  : 'bg-gray-600 text-gray-400 cursor-not-allowed'
              }`}
            >
              {isDeckValid ? (
                <div className="flex items-center justify-center space-x-2">
                  <Check className="w-5 h-5" />
                  <span>Save Deck</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Minus className="w-5 h-5" />
                  <span>Need {8 - player.deck.length} more cards</span>
                </div>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeckBuilder;