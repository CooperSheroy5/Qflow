import { create } from 'zustand';
import { GameState, Player, BattleField, CharacterCard, GamePhase, BattleEvent, BattleResult } from '@/types/game';
import { animeCharacters } from '@/data/characters';

interface GameStore extends GameState {
  // Actions
  setGamePhase: (phase: GamePhase) => void;
  setPlayer: (player: Player) => void;
  setOpponent: (opponent: Player) => void;
  setBattleField: (battleField: BattleField) => void;
  setElixir: (elixir: number) => void;
  setMaxElixir: (maxElixir: number) => void;
  setTimeRemaining: (time: number) => void;
  setSelectedCard: (card: CharacterCard | null) => void;
  startGame: () => void;
  pauseGame: () => void;
  resumeGame: () => void;
  endGame: () => void;
  updateGameState: (updates: Partial<GameState>) => void;
  addBattleEvent: (event: BattleEvent) => void;
  resetGame: () => void;
}

const initialPlayer: Player = {
  id: 'player-1',
  name: 'Player',
  level: 1,
  trophies: 0,
  health: 100,
  maxHealth: 100,
  deck: [],
  hand: [],
  elixir: 4,
  maxElixir: 10,
  isPlayer: true,
};

const initialOpponent: Player = {
  id: 'opponent-1',
  name: 'Opponent',
  level: 1,
  trophies: 0,
  health: 100,
  maxHealth: 100,
  deck: [],
  hand: [],
  elixir: 4,
  maxElixir: 10,
  isPlayer: false,
};

const initialBattleField: BattleField = {
  width: 800,
  height: 600,
  lanes: [
    {
      id: 'lane-1',
      name: 'Top Lane',
      x: 100,
      y: 150,
      width: 600,
      height: 50,
      isPlayerLane: true,
    },
    {
      id: 'lane-2',
      name: 'Middle Lane',
      x: 100,
      y: 300,
      width: 600,
      height: 50,
      isPlayerLane: true,
    },
    {
      id: 'lane-3',
      name: 'Bottom Lane',
      x: 100,
      y: 450,
      width: 600,
      height: 50,
      isPlayerLane: true,
    },
  ],
  towers: [
    {
      id: 'player-tower-1',
      name: 'Player Tower 1',
      x: 50,
      y: 200,
      health: 1000,
      maxHealth: 1000,
      damage: 100,
      range: 200,
      isPlayerTower: true,
      isDestroyed: false,
    },
    {
      id: 'player-tower-2',
      name: 'Player Tower 2',
      x: 50,
      y: 400,
      health: 1000,
      maxHealth: 1000,
      damage: 100,
      range: 200,
      isPlayerTower: true,
      isDestroyed: false,
    },
    {
      id: 'opponent-tower-1',
      name: 'Opponent Tower 1',
      x: 750,
      y: 200,
      health: 1000,
      maxHealth: 1000,
      damage: 100,
      range: 200,
      isPlayerTower: false,
      isDestroyed: false,
    },
    {
      id: 'opponent-tower-2',
      name: 'Opponent Tower 2',
      x: 750,
      y: 400,
      health: 1000,
      maxHealth: 1000,
      damage: 100,
      range: 200,
      isPlayerTower: false,
      isDestroyed: false,
    },
  ],
  characters: [],
};

const initialState: GameState = {
  isPlaying: false,
  isPaused: false,
  currentPhase: 'menu',
  player: initialPlayer,
  opponent: initialOpponent,
  battleField: initialBattleField,
  elixir: 4,
  maxElixir: 10,
  timeRemaining: 180, // 3 minutes
  selectedCard: null,
};

export const useGameStore = create<GameStore>((set, get) => ({
  ...initialState,

  setGamePhase: (phase: GamePhase) =>
    set((state) => ({
      ...state,
      currentPhase: phase,
    })),

  setPlayer: (player: Player) =>
    set((state) => ({
      ...state,
      player,
    })),

  setOpponent: (opponent: Player) =>
    set((state) => ({
      ...state,
      opponent,
    })),

  setBattleField: (battleField: BattleField) =>
    set((state) => ({
      ...state,
      battleField,
    })),

  setElixir: (elixir: number) =>
    set((state) => ({
      ...state,
      elixir: Math.min(elixir, state.maxElixir),
    })),

  setMaxElixir: (maxElixir: number) =>
    set((state) => ({
      ...state,
      maxElixir,
      elixir: Math.min(state.elixir, maxElixir),
    })),

  setTimeRemaining: (timeRemaining: number) =>
    set((state) => ({
      ...state,
      timeRemaining,
    })),

  setSelectedCard: (selectedCard: CharacterCard | null) =>
    set((state) => ({
      ...state,
      selectedCard,
    })),

  startGame: () =>
    set((state) => ({
      ...state,
      isPlaying: true,
      isPaused: false,
      currentPhase: 'battle',
      timeRemaining: 180,
      elixir: 4,
    })),

  pauseGame: () =>
    set((state) => ({
      ...state,
      isPaused: true,
    })),

  resumeGame: () =>
    set((state) => ({
      ...state,
      isPaused: false,
    })),

  endGame: () =>
    set((state) => ({
      ...state,
      isPlaying: false,
      isPaused: false,
      currentPhase: 'battle-end',
    })),

  updateGameState: (updates: Partial<GameState>) =>
    set((state) => ({
      ...state,
      ...updates,
    })),

  addBattleEvent: (event: BattleEvent) =>
    set((state) => ({
      ...state,
      // In a real implementation, you'd add this to a battle events array
      // For now, we'll just trigger a re-render
    })),

  resetGame: () =>
    set(() => ({
      ...initialState,
    })),
}));

// Selectors for derived state
export const usePlayerHand = () => useGameStore((state) => state.player.hand);
export const usePlayerDeck = () => useGameStore((state) => state.player.deck);
export const useElixir = () => useGameStore((state) => state.elixir);
export const useMaxElixir = () => useGameStore((state) => state.maxElixir);
export const useTimeRemaining = () => useGameStore((state) => state.timeRemaining);
export const useSelectedCard = () => useGameStore((state) => state.selectedCard);
export const useIsPlaying = () => useGameStore((state) => state.isPlaying);
export const useCurrentPhase = () => useGameStore((state) => state.currentPhase);
export const useBattleField = () => useGameStore((state) => state.battleField);