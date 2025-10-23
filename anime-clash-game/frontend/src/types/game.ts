// Game core types
export interface GameState {
  isPlaying: boolean;
  isPaused: boolean;
  currentPhase: GamePhase;
  player: Player;
  opponent: Player;
  battleField: BattleField;
  elixir: number;
  maxElixir: number;
  timeRemaining: number;
  selectedCard: CharacterCard | null;
}

export interface Player {
  id: string;
  name: string;
  level: number;
  trophies: number;
  health: number;
  maxHealth: number;
  deck: CharacterCard[];
  hand: CharacterCard[];
  elixir: number;
  maxElixir: number;
  isPlayer: boolean;
}

export interface BattleField {
  width: number;
  height: number;
  lanes: Lane[];
  towers: Tower[];
  characters: BattleCharacter[];
}

export interface Lane {
  id: string;
  name: string;
  x: number;
  y: number;
  width: number;
  height: number;
  isPlayerLane: boolean;
}

export interface Tower {
  id: string;
  name: string;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  damage: number;
  range: number;
  isPlayerTower: boolean;
  isDestroyed: boolean;
}

export interface BattleCharacter {
  id: string;
  card: CharacterCard;
  x: number;
  y: number;
  health: number;
  maxHealth: number;
  damage: number;
  speed: number;
  range: number;
  isPlayerCharacter: boolean;
  isMoving: boolean;
  isAttacking: boolean;
  target: BattleCharacter | Tower | null;
  lastAttackTime: number;
  specialAbilityCooldown: number;
  specialAbilityReady: boolean;
}

// Character card types
export interface CharacterCard {
  id: string;
  name: string;
  series: string;
  rarity: CharacterRarity;
  cost: number;
  health: number;
  damage: number;
  speed: number;
  range: number;
  specialAbility: SpecialAbility;
  description: string;
  imageUrl: string;
  level: number;
  experience: number;
  maxExperience: number;
}

export interface SpecialAbility {
  id: string;
  name: string;
  description: string;
  cooldown: number;
  damage?: number;
  heal?: number;
  effect?: AbilityEffect;
  animation: string;
}

export interface AbilityEffect {
  type: 'damage' | 'heal' | 'buff' | 'debuff' | 'summon' | 'teleport';
  value: number;
  duration?: number;
  target: 'self' | 'enemy' | 'all' | 'area';
  radius?: number;
}

// Game phases
export type GamePhase = 
  | 'menu'
  | 'deck-building'
  | 'matchmaking'
  | 'battle'
  | 'battle-end'
  | 'loading';

// Character rarities
export type CharacterRarity = 
  | 'common'
  | 'rare'
  | 'epic'
  | 'legendary'
  | 'mythic';

// Battle events
export interface BattleEvent {
  id: string;
  type: BattleEventType;
  timestamp: number;
  data: any;
}

export type BattleEventType = 
  | 'character-deployed'
  | 'character-died'
  | 'tower-destroyed'
  | 'ability-used'
  | 'damage-dealt'
  | 'heal-applied'
  | 'game-ended';

// Deck building
export interface Deck {
  id: string;
  name: string;
  cards: CharacterCard[];
  averageCost: number;
  isValid: boolean;
}

// Matchmaking
export interface MatchmakingState {
  isSearching: boolean;
  estimatedWaitTime: number;
  playersInQueue: number;
  currentTrophyRange: [number, number];
}

// Game settings
export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  graphicsQuality: 'low' | 'medium' | 'high';
  showDamageNumbers: boolean;
  autoDeploy: boolean;
}

// API types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface User {
  id: string;
  username: string;
  email: string;
  level: number;
  trophies: number;
  experience: number;
  maxExperience: number;
  coins: number;
  gems: number;
  unlockedCards: string[];
  decks: Deck[];
  statistics: UserStatistics;
}

export interface UserStatistics {
  gamesPlayed: number;
  gamesWon: number;
  gamesLost: number;
  winRate: number;
  totalDamageDealt: number;
  totalDamageTaken: number;
  charactersDeployed: number;
  towersDestroyed: number;
  longestWinStreak: number;
  currentWinStreak: number;
}

// Socket events
export interface SocketEvents {
  'battle:start': (battleData: BattleField) => void;
  'battle:update': (gameState: GameState) => void;
  'battle:event': (event: BattleEvent) => void;
  'battle:end': (result: BattleResult) => void;
  'matchmaking:found': (opponent: Player) => void;
  'matchmaking:update': (state: MatchmakingState) => void;
  'error': (error: string) => void;
}

export interface BattleResult {
  winner: 'player' | 'opponent' | 'draw';
  reason: 'tower-destroyed' | 'time-up' | 'disconnect';
  trophiesGained: number;
  experienceGained: number;
  coinsGained: number;
  newCards: CharacterCard[];
}