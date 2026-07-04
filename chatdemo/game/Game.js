import { Tank, DIRECTIONS } from './Tank.js';
import { Bullet } from './Bullet.js';
import { Map } from './Map.js';
import { EnemyAI } from './AI.js';

class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.map = new Map(this.width, this.height);
        this.playerTank = null;
        this.enemyTanks = [];
        this.enemyAIs = [];
        this.bullets = [];
        
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.maxEnemies = 5;
        this.currentEnemies = 0;
        this.enemiesSpawned = 0;
        this.maxEnemiesPerLevel = 10;
        
        this.gameState = 'idle';
        this.lastEnemySpawn = 0;
        this.enemySpawnInterval = 3000;
        
        this.onScoreUpdate = null;
        this.onLevelUpdate = null;
        this.onLivesUpdate = null;
        this.onEnemiesUpdate = null;
        this.onGameStateChange = null;
        
        this.keyState = {};
        this.setupInput();
    }

    setupInput() {
        document.addEventListener('keydown', (e) => {
            this.keyState[e.code] = true;
            
            if (e.code === 'Space') {
                e.preventDefault();
                this.playerFire();
            }
            
            if (e.code === 'KeyP') {
                this.togglePause();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keyState[e.code] = false;
        });
    }

    start() {
        this.gameState = 'playing';
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.initLevel();
        this.notifyStateChange();
    }

    initLevel() {
        this.map.initLevel(this.level);
        
        this.playerTank = new Tank(
            this.map.getPlayerSpawnPoint().x,
            this.map.getPlayerSpawnPoint().y,
            32,
            32,
            3
        );
        
        this.enemyTanks = [];
        this.enemyAIs = [];
        this.bullets = [];
        this.currentEnemies = 0;
        this.enemiesSpawned = 0;
        this.lastEnemySpawn = performance.now();
        
        this.spawnEnemy();
        
        this.notifyScoreUpdate();
        this.notifyLevelUpdate();
        this.notifyLivesUpdate();
        this.notifyEnemiesUpdate();
    }

    spawnEnemy() {
        if (this.currentEnemies >= this.maxEnemies) return;
        if (this.enemiesSpawned >= this.maxEnemiesPerLevel) return;
        
        const spawnPoints = this.map.getSpawnPoints();
        const spawnPoint = spawnPoints[this.enemiesSpawned % spawnPoints.length];
        
        const enemy = new Tank(
            spawnPoint.x,
            spawnPoint.y,
            32,
            32,
            2,
            false
        );
        
        const ai = new EnemyAI(enemy, this);
        
        this.enemyTanks.push(enemy);
        this.enemyAIs.push(ai);
        this.currentEnemies++;
        this.enemiesSpawned++;
        
        this.notifyEnemiesUpdate();
    }

    update(deltaTime) {
        if (this.gameState !== 'playing') return;
        
        this.handlePlayerMovement();
        
        const now = performance.now();
        if (now - this.lastEnemySpawn >= this.enemySpawnInterval) {
            this.spawnEnemy();
            this.lastEnemySpawn = now;
        }
        
        this.enemyAIs.forEach(ai => ai.update(deltaTime));
        
        this.bullets.forEach(bullet => {
            if (bullet.active) {
                bullet.update(deltaTime);
                this.checkBulletCollisions(bullet);
            }
        });
        
        this.bullets = this.bullets.filter(b => b.active);
        this.enemyTanks = this.enemyTanks.filter(t => t.active);
        this.enemyAIs = this.enemyAIs.filter(ai => ai.tank.active);
        
        this.currentEnemies = this.enemyTanks.length;
        this.notifyEnemiesUpdate();
        
        if (this.enemyTanks.length === 0 && this.enemiesSpawned >= this.maxEnemiesPerLevel) {
            this.nextLevel();
        }
        
        if (this.map.isBaseDestroyed()) {
            this.gameOver();
        }
    }

    handlePlayerMovement() {
        if (!this.playerTank || !this.playerTank.active) return;
        
        if (this.keyState['ArrowUp'] || this.keyState['KeyW']) {
            this.playerTank.move(DIRECTIONS.UP, this.map);
        } else if (this.keyState['ArrowDown'] || this.keyState['KeyS']) {
            this.playerTank.move(DIRECTIONS.DOWN, this.map);
        } else if (this.keyState['ArrowLeft'] || this.keyState['KeyA']) {
            this.playerTank.move(DIRECTIONS.LEFT, this.map);
        } else if (this.keyState['ArrowRight'] || this.keyState['KeyD']) {
            this.playerTank.move(DIRECTIONS.RIGHT, this.map);
        }
    }

    playerFire() {
        if (!this.playerTank || !this.playerTank.active) return;
        
        const bulletData = this.playerTank.fire();
        if (bulletData) {
            this.addBullet(bulletData);
        }
    }

    addBullet(bulletData) {
        const bullet = new Bullet(
            bulletData.x,
            bulletData.y,
            bulletData.dx,
            bulletData.dy,
            bulletData.isPlayerBullet
        );
        this.bullets.push(bullet);
    }

    checkBulletCollisions(bullet) {
        if (bullet.isOutOfBounds(this.width, this.height)) {
            bullet.destroy();
            return;
        }
        
        const mapResult = this.map.checkBulletCollision(bullet);
        if (mapResult.hit) {
            bullet.destroy();
            
            if (mapResult.type === 'brick') {
                this.score += 10;
                this.notifyScoreUpdate();
            } else if (mapResult.type === 'base') {
                this.gameOver();
            }
            return;
        }
        
        if (bullet.isPlayerBullet) {
            this.enemyTanks.forEach(enemy => {
                if (enemy.active && bullet.checkCollision(enemy.getBounds())) {
                    bullet.destroy();
                    enemy.destroy();
                    this.currentEnemies--;
                    this.score += 100;
                    this.notifyScoreUpdate();
                    this.notifyEnemiesUpdate();
                }
            });
        } else {
            if (this.playerTank && this.playerTank.active && bullet.checkCollision(this.playerTank.getBounds())) {
                bullet.destroy();
                this.playerHit();
            }
        }
        
        this.bullets.forEach(other => {
            if (other !== bullet && other.active && bullet.checkCollision(other.getBounds())) {
                bullet.destroy();
                other.destroy();
            }
        });
    }

    playerHit() {
        this.lives--;
        this.notifyLivesUpdate();
        
        if (this.lives <= 0) {
            this.gameOver();
        } else {
            const spawn = this.map.getPlayerSpawnPoint();
            this.playerTank.x = spawn.x;
            this.playerTank.y = spawn.y;
            this.playerTank.direction = DIRECTIONS.UP;
        }
    }

    nextLevel() {
        this.level++;
        this.maxEnemies = Math.min(this.maxEnemies + 1, 8);
        this.maxEnemiesPerLevel = this.level * 10;
        this.enemySpawnInterval = Math.max(1500, 3000 - this.level * 200);
        
        this.initLevel();
        this.notifyLevelUpdate();
    }

    togglePause() {
        if (this.gameState === 'playing') {
            this.gameState = 'paused';
        } else if (this.gameState === 'paused') {
            this.gameState = 'playing';
        }
        this.notifyStateChange();
    }

    gameOver() {
        this.gameState = 'gameover';
        this.notifyStateChange();
    }

    restart() {
        this.gameState = 'idle';
        this.notifyStateChange();
    }

    render(ctx) {
        this.map.render(ctx);
        
        if (this.playerTank && this.playerTank.visible) {
            this.playerTank.render(ctx);
        }
        
        this.enemyTanks.forEach(enemy => {
            if (enemy.visible) {
                enemy.render(ctx);
            }
        });
        
        this.bullets.forEach(bullet => {
            if (bullet.visible) {
                bullet.render(ctx);
            }
        });
    }

    notifyScoreUpdate() {
        if (this.onScoreUpdate) this.onScoreUpdate(this.score);
    }

    notifyLevelUpdate() {
        if (this.onLevelUpdate) this.onLevelUpdate(this.level);
    }

    notifyLivesUpdate() {
        if (this.onLivesUpdate) this.onLivesUpdate(this.lives);
    }

    notifyEnemiesUpdate() {
        if (this.onEnemiesUpdate) this.onEnemiesUpdate(this.currentEnemies);
    }

    notifyStateChange() {
        if (this.onGameStateChange) this.onGameStateChange(this.gameState);
    }

    handleMobileInput(action) {
        if (this.gameState !== 'playing') return;
        
        switch (action) {
            case 'up':
                this.playerTank.move(DIRECTIONS.UP, this.map);
                break;
            case 'down':
                this.playerTank.move(DIRECTIONS.DOWN, this.map);
                break;
            case 'left':
                this.playerTank.move(DIRECTIONS.LEFT, this.map);
                break;
            case 'right':
                this.playerTank.move(DIRECTIONS.RIGHT, this.map);
                break;
            case 'fire':
                this.playerFire();
                break;
        }
    }
}

export { Game };