import Phaser from 'phaser';
import { useGameStore } from '@/stores/gameStore';
import { BattleCharacter, CharacterCard, BattleEvent } from '@/types/game';

export default class BattleGame extends Phaser.Scene {
  private gameState: any;
  private battleField: Phaser.GameObjects.Graphics;
  private characters: Map<string, Phaser.GameObjects.Sprite>;
  private towers: Map<string, Phaser.GameObjects.Sprite>;
  private lanes: Phaser.GameObjects.Graphics[];
  private selectedCard: CharacterCard | null = null;
  private isMuted: boolean = false;

  constructor() {
    super({ key: 'BattleGame' });
    this.characters = new Map();
    this.towers = new Map();
    this.lanes = [];
  }

  init() {
    this.gameState = useGameStore.getState();
  }

  create() {
    const { width, height } = this.scale;
    
    // Create battle field background
    this.battleField = this.add.graphics();
    this.drawBattleField();
    
    // Create lanes
    this.createLanes();
    
    // Create towers
    this.createTowers();
    
    // Set up input handling
    this.setupInput();
    
    // Start game loop
    this.time.addEvent({
      delay: 1000,
      callback: this.updateGameState,
      callbackScope: this,
      loop: true
    });

    // Elixir generation
    this.time.addEvent({
      delay: 2800, // Generate 1 elixir every 2.8 seconds
      callback: this.generateElixir,
      callbackScope: this,
      loop: true
    });
  }

  private drawBattleField() {
    const { width, height } = this.scale;
    
    // Clear previous graphics
    this.battleField.clear();
    
    // Draw background
    this.battleField.fillStyle(0x1e293b);
    this.battleField.fillRect(0, 0, width, height);
    
    // Draw center line
    this.battleField.lineStyle(2, 0x64748b);
    this.battleField.beginPath();
    this.battleField.moveTo(width / 2, 0);
    this.battleField.lineTo(width / 2, height);
    this.battleField.strokePath();
    
    // Draw deployment zones
    this.drawDeploymentZones();
  }

  private drawDeploymentZones() {
    const { width, height } = this.scale;
    
    // Player deployment zone (bottom half)
    this.battleField.fillStyle(0x0ea5e9, 0.1);
    this.battleField.fillRect(0, height / 2, width, height / 2);
    
    // Opponent deployment zone (top half)
    this.battleField.fillStyle(0xef4444, 0.1);
    this.battleField.fillRect(0, 0, width, height / 2);
  }

  private createLanes() {
    const { width, height } = this.scale;
    const laneHeight = height / 3;
    
    for (let i = 0; i < 3; i++) {
      const lane = this.add.graphics();
      const y = i * laneHeight + laneHeight / 2;
      
      // Draw lane separator
      lane.lineStyle(1, 0x475569, 0.5);
      lane.beginPath();
      lane.moveTo(0, y);
      lane.lineTo(width, y);
      lane.strokePath();
      
      this.lanes.push(lane);
    }
  }

  private createTowers() {
    const { width, height } = this.scale;
    
    // Player towers (bottom)
    const playerTower1 = this.add.sprite(100, height * 0.75, 'tower');
    const playerTower2 = this.add.sprite(100, height * 0.25, 'tower');
    
    // Opponent towers (top)
    const opponentTower1 = this.add.sprite(width - 100, height * 0.25, 'tower');
    const opponentTower2 = this.add.sprite(width - 100, height * 0.75, 'tower');
    
    // Set tower properties
    [playerTower1, playerTower2, opponentTower1, opponentTower2].forEach((tower, index) => {
      tower.setScale(0.5);
      tower.setTint(index < 2 ? 0x0ea5e9 : 0xef4444); // Blue for player, red for opponent
      tower.setInteractive();
      
      // Add health bar
      this.addHealthBar(tower, 1000, 1000);
      
      this.towers.set(`tower-${index}`, tower);
    });
  }

  private setupInput() {
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.selectedCard) return;
      
      const { x, y } = pointer;
      const { width, height } = this.scale;
      
      // Check if click is in player deployment zone
      if (y > height / 2) {
        this.deployCharacter(this.selectedCard, x, y);
      }
    });
  }

  private deployCharacter(card: CharacterCard, x: number, y: number) {
    const currentState = useGameStore.getState();
    
    // Check if player has enough elixir
    if (currentState.elixir < card.cost) {
      this.showMessage('Not enough elixir!', x, y);
      return;
    }
    
    // Create character sprite
    const character = this.add.sprite(x, y, 'character');
    character.setScale(0.3);
    character.setTint(0x0ea5e9); // Blue for player characters
    
    // Add character to game state
    const battleCharacter: BattleCharacter = {
      id: `char-${Date.now()}`,
      card,
      x,
      y,
      health: card.health,
      maxHealth: card.health,
      damage: card.damage,
      speed: card.speed,
      range: card.range,
      isPlayerCharacter: true,
      isMoving: true,
      isAttacking: false,
      target: null,
      lastAttackTime: 0,
      specialAbilityCooldown: 0,
      specialAbilityReady: true,
    };
    
    this.characters.set(battleCharacter.id, character);
    
    // Add health bar
    this.addHealthBar(character, card.health, card.health);
    
    // Update game state
    useGameStore.getState().setElixir(currentState.elixir - card.cost);
    useGameStore.getState().setSelectedCard(null);
    
    // Add battle event
    this.addBattleEvent({
      id: `event-${Date.now()}`,
      type: 'character-deployed',
      timestamp: Date.now(),
      data: { character: battleCharacter }
    });
    
    // Start character AI
    this.startCharacterAI(battleCharacter);
  }

  private addHealthBar(sprite: Phaser.GameObjects.Sprite, currentHealth: number, maxHealth: number) {
    const healthBar = this.add.graphics();
    const updateHealthBar = () => {
      healthBar.clear();
      healthBar.fillStyle(0xef4444);
      healthBar.fillRect(sprite.x - 25, sprite.y - 40, 50, 4);
      healthBar.fillStyle(0x10b981);
      healthBar.fillRect(sprite.x - 25, sprite.y - 40, (currentHealth / maxHealth) * 50, 4);
    };
    
    updateHealthBar();
    sprite.setData('healthBar', healthBar);
    sprite.setData('updateHealthBar', updateHealthBar);
  }

  private startCharacterAI(character: BattleCharacter) {
    this.time.addEvent({
      delay: 100,
      callback: () => {
        this.updateCharacterAI(character);
      },
      callbackScope: this,
      loop: true
    });
  }

  private updateCharacterAI(character: BattleCharacter) {
    const sprite = this.characters.get(character.id);
    if (!sprite) return;
    
    // Move character towards enemy side
    const { width } = this.scale;
    const targetX = character.isPlayerCharacter ? width - 100 : 100;
    const direction = character.isPlayerCharacter ? 1 : -1;
    
    // Move character
    sprite.x += character.speed * direction * 0.5;
    
    // Check for enemies in range
    const enemies = this.findEnemiesInRange(character);
    if (enemies.length > 0) {
      this.attackEnemy(character, enemies[0]);
    }
    
    // Check if character reached the end
    if ((character.isPlayerCharacter && sprite.x >= width - 100) ||
        (!character.isPlayerCharacter && sprite.x <= 100)) {
      this.characterReachedEnd(character);
    }
  }

  private findEnemiesInRange(character: BattleCharacter): Phaser.GameObjects.Sprite[] {
    const enemies: Phaser.GameObjects.Sprite[] = [];
    const sprite = this.characters.get(character.id);
    if (!sprite) return enemies;
    
    this.characters.forEach((otherSprite, otherId) => {
      if (otherId === character.id) return;
      
      const distance = Phaser.Math.Distance.Between(sprite.x, sprite.y, otherSprite.x, otherSprite.y);
      if (distance <= character.range * 50) { // Scale range
        enemies.push(otherSprite);
      }
    });
    
    return enemies;
  }

  private attackEnemy(character: BattleCharacter, enemy: Phaser.GameObjects.Sprite) {
    const now = Date.now();
    if (now - character.lastAttackTime < 1000) return; // Attack cooldown
    
    character.lastAttackTime = now;
    character.isAttacking = true;
    
    // Play attack animation
    enemy.setTint(0xff0000); // Flash red
    this.time.delayedCall(200, () => {
      enemy.clearTint();
    });
    
    // Deal damage
    const currentHealth = enemy.getData('currentHealth') || 100;
    const newHealth = Math.max(0, currentHealth - character.damage);
    enemy.setData('currentHealth', newHealth);
    
    // Update health bar
    const updateHealthBar = enemy.getData('updateHealthBar');
    if (updateHealthBar) {
      updateHealthBar();
    }
    
    // Show damage number
    this.showDamageNumber(character.damage, enemy.x, enemy.y);
    
    // Check if enemy died
    if (newHealth <= 0) {
      this.characterDied(enemy);
    }
    
    character.isAttacking = false;
  }

  private characterReachedEnd(character: BattleCharacter) {
    // Deal damage to enemy tower
    const { width } = this.scale;
    const towerX = character.isPlayerCharacter ? width - 100 : 100;
    const tower = this.towers.get(character.isPlayerCharacter ? 'tower-2' : 'tower-0');
    
    if (tower) {
      const currentHealth = tower.getData('currentHealth') || 1000;
      const newHealth = Math.max(0, currentHealth - character.damage);
      tower.setData('currentHealth', newHealth);
      
      // Update health bar
      const updateHealthBar = tower.getData('updateHealthBar');
      if (updateHealthBar) {
        updateHealthBar();
      }
      
      // Check if tower destroyed
      if (newHealth <= 0) {
        this.towerDestroyed(tower);
      }
    }
    
    // Remove character
    this.characterDied(this.characters.get(character.id)!);
  }

  private characterDied(sprite: Phaser.GameObjects.Sprite) {
    // Play death animation
    sprite.setTint(0x666666);
    this.tweens.add({
      targets: sprite,
      alpha: 0,
      scale: 0,
      duration: 500,
      onComplete: () => {
        sprite.destroy();
      }
    });
    
    // Remove health bar
    const healthBar = sprite.getData('healthBar');
    if (healthBar) {
      healthBar.destroy();
    }
  }

  private towerDestroyed(tower: Phaser.GameObjects.Sprite) {
    tower.setTint(0x666666);
    this.showMessage('Tower Destroyed!', tower.x, tower.y);
    
    // Check for game end
    this.checkGameEnd();
  }

  private checkGameEnd() {
    // Simple game end check - in a real implementation, this would be more sophisticated
    const playerTowersAlive = Array.from(this.towers.values()).filter(tower => 
      tower.getData('currentHealth') > 0 && tower.tint === 0x0ea5e9
    ).length;
    
    const opponentTowersAlive = Array.from(this.towers.values()).filter(tower => 
      tower.getData('currentHealth') > 0 && tower.tint === 0xef4444
    ).length;
    
    if (playerTowersAlive === 0 || opponentTowersAlive === 0) {
      this.endGame(playerTowersAlive > 0 ? 'player' : 'opponent');
    }
  }

  private endGame(winner: 'player' | 'opponent') {
    this.showMessage(`${winner === 'player' ? 'You' : 'Opponent'} Wins!`, this.scale.width / 2, this.scale.height / 2);
    
    // Update game state
    useGameStore.getState().setGamePhase('battle-end');
  }

  private showMessage(text: string, x: number, y: number) {
    const message = this.add.text(x, y, text, {
      fontSize: '24px',
      color: '#ffffff',
      stroke: '#000000',
      strokeThickness: 2
    });
    message.setOrigin(0.5);
    
    this.tweens.add({
      targets: message,
      y: y - 50,
      alpha: 0,
      duration: 2000,
      onComplete: () => {
        message.destroy();
      }
    });
  }

  private showDamageNumber(damage: number, x: number, y: number) {
    const damageText = this.add.text(x, y, `-${damage}`, {
      fontSize: '20px',
      color: '#ef4444',
      stroke: '#000000',
      strokeThickness: 2
    });
    damageText.setOrigin(0.5);
    
    this.tweens.add({
      targets: damageText,
      y: y - 30,
      alpha: 0,
      duration: 1000,
      onComplete: () => {
        damageText.destroy();
      }
    });
  }

  private generateElixir() {
    const currentState = useGameStore.getState();
    if (currentState.elixir < currentState.maxElixir) {
      useGameStore.getState().setElixir(currentState.elixir + 1);
    }
  }

  private updateGameState() {
    const currentState = useGameStore.getState();
    
    // Update time remaining
    if (currentState.timeRemaining > 0) {
      useGameStore.getState().setTimeRemaining(currentState.timeRemaining - 1);
    } else {
      this.endGame('draw');
    }
  }

  private addBattleEvent(event: BattleEvent) {
    useGameStore.getState().addBattleEvent(event);
  }

  public pause() {
    this.scene.pause();
  }

  public resume() {
    this.scene.resume();
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    this.sound.mute = muted;
  }

  public destroy() {
    this.scene.stop();
    this.scene.remove();
  }
}