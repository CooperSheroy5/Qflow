import Phaser from 'phaser';
import { gameConfig } from './GameConfig';

export class GameManager {
  private game: Phaser.Game | null = null;
  private container: HTMLElement;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  public start(): void {
    if (this.game) {
      this.destroy();
    }

    this.game = new Phaser.Game({
      ...gameConfig,
      parent: this.container,
    });
  }

  public pause(): void {
    if (this.game) {
      this.game.scene.pause('BattleGame');
    }
  }

  public resume(): void {
    if (this.game) {
      this.game.scene.resume('BattleGame');
    }
  }

  public setMuted(muted: boolean): void {
    if (this.game) {
      this.game.sound.mute = muted;
    }
  }

  public destroy(): void {
    if (this.game) {
      this.game.destroy(true);
      this.game = null;
    }
  }

  public getGame(): Phaser.Game | null {
    return this.game;
  }
}