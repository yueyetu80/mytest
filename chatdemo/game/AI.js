import { DIRECTIONS } from './Tank.js';

class EnemyAI {
    constructor(tank, game) {
        this.tank = tank;
        this.game = game;
        this.targetDirection = DIRECTIONS.DOWN;
        this.changeDirectionTimer = 0;
        this.changeDirectionInterval = 2000 + Math.random() * 2000;
        this.stuckCounter = 0;
    }

    update(deltaTime) {
        if (!this.tank.active) return;
        
        this.changeDirectionTimer += deltaTime * 1000;
        
        const playerPos = this.game.playerTank ? {
            x: this.game.playerTank.x,
            y: this.game.playerTank.y
        } : null;
        
        if (this.changeDirectionTimer >= this.changeDirectionInterval) {
            this.changeDirection(playerPos);
            this.changeDirectionTimer = 0;
            this.changeDirectionInterval = 2000 + Math.random() * 2000;
        }
        
        const moved = this.tank.move(this.targetDirection, this.game.map);
        
        if (!moved) {
            this.stuckCounter++;
            if (this.stuckCounter > 10) {
                this.changeDirection(playerPos);
                this.stuckCounter = 0;
            }
        } else {
            this.stuckCounter = 0;
        }
        
        if (this.tank.canFire() && Math.random() < 0.02) {
            const bulletData = this.tank.fire();
            if (bulletData) {
                this.game.addBullet(bulletData);
            }
        }
    }

    changeDirection(playerPos) {
        const directions = [DIRECTIONS.UP, DIRECTIONS.RIGHT, DIRECTIONS.DOWN, DIRECTIONS.LEFT];
        
        if (playerPos && Math.random() < 0.6) {
            const dx = playerPos.x - this.tank.x;
            const dy = playerPos.y - this.tank.y;
            
            if (Math.abs(dx) > Math.abs(dy)) {
                this.targetDirection = dx > 0 ? DIRECTIONS.RIGHT : DIRECTIONS.LEFT;
            } else {
                this.targetDirection = dy > 0 ? DIRECTIONS.DOWN : DIRECTIONS.UP;
            }
        } else {
            const filteredDirections = directions.filter(d => d !== this.getOppositeDirection(this.targetDirection));
            this.targetDirection = filteredDirections[Math.floor(Math.random() * filteredDirections.length)];
        }
    }

    getOppositeDirection(direction) {
        switch (direction) {
            case DIRECTIONS.UP: return DIRECTIONS.DOWN;
            case DIRECTIONS.DOWN: return DIRECTIONS.UP;
            case DIRECTIONS.LEFT: return DIRECTIONS.RIGHT;
            case DIRECTIONS.RIGHT: return DIRECTIONS.LEFT;
            default: return DIRECTIONS.UP;
        }
    }
}

export { EnemyAI };