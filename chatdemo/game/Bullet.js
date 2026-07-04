class Bullet {
    constructor(x, y, dx, dy, isPlayerBullet) {
        this.x = x;
        this.y = y;
        this.dx = dx;
        this.dy = dy;
        this.isPlayerBullet = isPlayerBullet;
        this.width = 6;
        this.height = 6;
        this.active = true;
        this.visible = true;
        this.color = isPlayerBullet ? '#FFD700' : '#FF6B6B';
    }

    update(deltaTime) {
        this.x += this.dx;
        this.y += this.dy;
    }

    render(ctx) {
        if (!this.active) return;
        
        ctx.save();
        
        const gradient = ctx.createRadialGradient(
            this.x + this.width / 2,
            this.y + this.height / 2,
            0,
            this.x + this.width / 2,
            this.y + this.height / 2,
            this.width / 2
        );
        
        gradient.addColorStop(0, '#FFF');
        gradient.addColorStop(0.5, this.color);
        gradient.addColorStop(1, '#333');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(
            this.x + this.width / 2,
            this.y + this.height / 2,
            this.width / 2,
            0,
            Math.PI * 2
        );
        ctx.fill();
        
        ctx.strokeStyle = '#FFF';
        ctx.lineWidth = 1;
        ctx.stroke();
        
        ctx.restore();
    }

    getBounds() {
        return {
            x: this.x,
            y: this.y,
            width: this.width,
            height: this.height
        };
    }

    checkCollision(rect) {
        return this.x < rect.x + rect.width &&
               this.x + this.width > rect.x &&
               this.y < rect.y + rect.height &&
               this.y + this.height > rect.y;
    }

    isOutOfBounds(mapWidth, mapHeight) {
        return this.x < 0 || this.x > mapWidth ||
               this.y < 0 || this.y > mapHeight;
    }

    destroy() {
        this.active = false;
        this.visible = false;
    }
}

export { Bullet };