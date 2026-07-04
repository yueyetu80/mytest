const DIRECTIONS = {
    UP: 0,
    RIGHT: 1,
    DOWN: 2,
    LEFT: 3
};

class Tank {
    constructor(x, y, width, height, speed, isPlayer = false) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.direction = DIRECTIONS.UP;
        this.isPlayer = isPlayer;
        this.active = true;
        this.visible = true;
        this.fireCooldown = 0;
        this.maxFireCooldown = isPlayer ? 300 : 1000;
        this.color = isPlayer ? '#4CAF50' : '#f44336';
        
        this.angle = 0;
        this.moveAnim = 0;
    }

    update(deltaTime) {
        if (this.fireCooldown > 0) {
            this.fireCooldown -= deltaTime * 1000;
        }
        this.moveAnim += deltaTime * 5;
    }

    render(ctx) {
        ctx.save();
        
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        
        ctx.translate(centerX, centerY);
        ctx.rotate((this.direction * Math.PI) / 2);
        
        const offset = Math.sin(this.moveAnim) * 2;
        
        ctx.fillStyle = this.color;
        ctx.fillRect(-this.width / 2, -this.height / 2, this.width, this.height);
        
        ctx.fillStyle = '#333';
        ctx.fillRect(-this.width / 4, -this.height / 2 - 8 + offset, this.width / 2, this.height / 2);
        
        ctx.fillStyle = '#555';
        ctx.fillRect(-this.width / 3, this.height / 4, this.width / 6, this.height / 2);
        ctx.fillRect(this.width / 6, this.height / 4, this.width / 6, this.height / 2);
        
        ctx.fillStyle = '#666';
        ctx.beginPath();
        ctx.arc(-this.width / 3, this.height / 2 + 5, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(this.width / 6, this.height / 2 + 5, 5, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
    }

    move(direction, map) {
        this.direction = direction;
        
        let newX = this.x;
        let newY = this.y;
        
        switch (direction) {
            case DIRECTIONS.UP:
                newY -= this.speed;
                break;
            case DIRECTIONS.RIGHT:
                newX += this.speed;
                break;
            case DIRECTIONS.DOWN:
                newY += this.speed;
                break;
            case DIRECTIONS.LEFT:
                newX -= this.speed;
                break;
        }
        
        if (this.canMoveTo(newX, newY, map)) {
            this.x = newX;
            this.y = newY;
            return true;
        }
        
        return false;
    }

    canMoveTo(newX, newY, map) {
        if (newX < 0 || newX + this.width > map.width ||
            newY < 0 || newY + this.height > map.height) {
            return false;
        }
        
        return !map.checkCollision({ x: newX, y: newY, width: this.width, height: this.height });
    }

    canFire() {
        return this.fireCooldown <= 0;
    }

    fire() {
        if (!this.canFire()) return null;
        
        this.fireCooldown = this.maxFireCooldown;
        
        let bulletX = this.x + this.width / 2 - 3;
        let bulletY = this.y + this.height / 2 - 3;
        
        const bulletSpeed = 8;
        let bulletDx = 0;
        let bulletDy = 0;
        
        switch (this.direction) {
            case DIRECTIONS.UP:
                bulletDy = -bulletSpeed;
                bulletY = this.y - 10;
                break;
            case DIRECTIONS.RIGHT:
                bulletDx = bulletSpeed;
                bulletX = this.x + this.width + 4;
                break;
            case DIRECTIONS.DOWN:
                bulletDy = bulletSpeed;
                bulletY = this.y + this.height + 4;
                break;
            case DIRECTIONS.LEFT:
                bulletDx = -bulletSpeed;
                bulletX = this.x - 10;
                break;
        }
        
        return {
            x: bulletX,
            y: bulletY,
            dx: bulletDx,
            dy: bulletDy,
            isPlayerBullet: this.isPlayer
        };
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    destroy() {
        this.active = false;
        this.visible = false;
    }
}

export { Tank, DIRECTIONS };