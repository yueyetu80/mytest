class GameEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        this.running = false;
        this.paused = false;
        this.lastTime = 0;
        this.gameObjects = [];
        this.entities = [];
        this.onUpdateCallback = null;
        this.onRenderCallback = null;
    }

    init(width, height) {
        this.width = width;
        this.height = height;
        this.canvas.width = width;
        this.canvas.height = height;
    }

    start() {
        this.running = true;
        this.paused = false;
        this.lastTime = performance.now();
        this.gameLoop();
    }

    pause() {
        this.paused = !this.paused;
    }

    stop() {
        this.running = false;
    }

    gameLoop() {
        if (!this.running) return;
        
        const currentTime = performance.now();
        const deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        
        if (!this.paused) {
            this.update(deltaTime);
        }
        
        this.render();
        
        requestAnimationFrame(() => this.gameLoop());
    }

    update(deltaTime) {
        this.entities.forEach(entity => {
            if (entity.active) {
                entity.update(deltaTime);
            }
        });
        
        if (this.onUpdateCallback) {
            this.onUpdateCallback(deltaTime);
        }
    }

    render() {
        this.ctx.fillStyle = '#000';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.entities.forEach(entity => {
            if (entity.visible) {
                entity.render(this.ctx);
            }
        });
        
        if (this.onRenderCallback) {
            this.onRenderCallback(this.ctx);
        }
    }

    addEntity(entity) {
        if (!this.entities.includes(entity)) {
            this.entities.push(entity);
        }
    }

    removeEntity(entity) {
        const index = this.entities.indexOf(entity);
        if (index !== -1) {
            this.entities.splice(index, 1);
        }
    }

    clearEntities() {
        this.entities = [];
    }

    setUpdateCallback(callback) {
        this.onUpdateCallback = callback;
    }

    setRenderCallback(callback) {
        this.onRenderCallback = callback;
    }

    checkCollision(rect1, rect2) {
        return rect1.x < rect2.x + rect2.width &&
               rect1.x + rect1.width > rect2.x &&
               rect1.y < rect2.y + rect2.height &&
               rect1.y + rect1.height > rect2.y;
    }

    drawRect(ctx, x, y, width, height, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, width, height);
    }

    drawCircle(ctx, x, y, radius, color) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
    }

    drawText(ctx, text, x, y, color = '#fff', fontSize = 16) {
        ctx.fillStyle = color;
        ctx.font = `${fontSize}px Arial`;
        ctx.textAlign = 'center';
        ctx.fillText(text, x, y);
    }
}

export { GameEngine };