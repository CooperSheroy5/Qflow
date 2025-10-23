import { GameConfig as PhaserGameConfig } from 'phaser';
import BattleGame from './BattleGame';

export const gameConfig: PhaserGameConfig = {
  type: Phaser.AUTO,
  width: 800,
  height: 600,
  parent: 'game-container',
  backgroundColor: '#1e293b',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0 },
      debug: false
    }
  },
  scene: [BattleGame],
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    min: {
      width: 400,
      height: 300
    },
    max: {
      width: 1200,
      height: 900
    }
  },
  render: {
    antialias: true,
    pixelArt: false
  }
};