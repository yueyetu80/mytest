const TILE_SIZE = 32;
const TILE_TYPES = {
    EMPTY: 0,
    BRICK: 1,
    STEEL: 2,
    GRASS: 3,
    WATER: 4,
    BASE: 5
};

class Map {
    constructor(width, height) {
        this.width = width;
        this.height = height;
        this.tileWidth = TILE_SIZE;
        this.tileHeight = TILE_SIZE;
        this.tiles = [];
        this.basePosition = null;
    }

    initLevel(level) {
        const cols = Math.floor(this.width / this.tileWidth);
        const rows = Math.floor(this.height / this.tileHeight);
        
        this.tiles = [];
        for (let y = 0; y < rows; y++) {
            this.tiles[y] = [];
            for (let x = 0; x < cols; x++) {
                this.tiles[y][x] = TILE_TYPES.EMPTY;
            }
        }
        
        this.generateLevel(level);
    }

    generateLevel(level) {
        const patterns = [
            [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
            [1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
            [1, 0, 0, 1, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 1, 0, 0, 1, 1, 1, 1],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [2, 0, 0, 1, 1, 1, 1, 0, 0, 2],
            [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
            [0, 0, 0, 1, 0, 0, 1, 0, 0, 0],
            [1, 1, 0, 0, 0, 0, 0, 0, 1, 1]
        ];
        
        const offsetX = 2;
        const offsetY = 2;
        
        for (let py = 0; py < patterns.length; py++) {
            for (let px = 0; px < patterns[py].length; px++) {
                const ty = py + offsetY;
                const tx = px + offsetX;
                
                if (ty < this.tiles.length && tx < this.tiles[0].length) {
                    let tileType = patterns[py][px];
                    
                    if (level > 1 && Math.random() < 0.2) {
                        if (tileType === TILE_TYPES.BRICK) {
                            tileType = TILE_TYPES.STEEL;
                        }
                    }
                    
                    if (level > 2 && Math.random() < 0.1) {
                        if (tileType === TILE_TYPES.EMPTY) {
                            tileType = TILE_TYPES.GRASS;
                        }
                    }
                    
                    this.tiles[ty][tx] = tileType;
                }
            }
        }
        
        const baseCol = Math.floor(this.tiles[0].length / 2);
        const baseRow = this.tiles.length - 1;
        
        this.tiles[baseRow][baseCol] = TILE_TYPES.BASE;
        this.tiles[baseRow][baseCol - 1] = TILE_TYPES.BRICK;
        this.tiles[baseRow][baseCol + 1] = TILE_TYPES.BRICK;
        this.tiles[baseRow - 1][baseCol - 1] = TILE_TYPES.BRICK;
        this.tiles[baseRow - 1][baseCol] = TILE_TYPES.BRICK;
        this.tiles[baseRow - 1][baseCol + 1] = TILE_TYPES.BRICK;
        
        this.basePosition = { x: baseCol * this.tileWidth, y: baseRow * this.tileHeight };
    }

    render(ctx) {
        for (let y = 0; y < this.tiles.length; y++) {
            for (let x = 0; x < this.tiles[y].length; x++) {
                const tile = this.tiles[y][x];
                const px = x * this.tileWidth;
                const py = y * this.tileHeight;
                
                switch (tile) {
                    case TILE_TYPES.BRICK:
                        this.renderBrick(ctx, px, py);
                        break;
                    case TILE_TYPES.STEEL:
                        this.renderSteel(ctx, px, py);
                        break;
                    case TILE_TYPES.GRASS:
                        this.renderGrass(ctx, px, py);
                        break;
                    case TILE_TYPES.WATER:
                        this.renderWater(ctx, px, py);
                        break;
                    case TILE_TYPES.BASE:
                        this.renderBase(ctx, px, py);
                        break;
                }
            }
        }
    }

    renderBrick(ctx, x, y) {
        ctx.fillStyle = '#8B4513';
        ctx.fillRect(x, y, this.tileWidth, this.tileHeight);
        
        ctx.strokeStyle = '#5D3A1A';
        ctx.lineWidth = 1;
        
        for (let i = 0; i < 4; i++) {
            ctx.strokeRect(x + (i % 2) * 16, y + Math.floor(i / 2) * 16, 16, 16);
        }
        
        ctx.fillStyle = '#A0522D';
        ctx.fillRect(x + 2, y + 2, 12, 12);
        ctx.fillRect(x + 18, y + 18, 12, 12);
    }

    renderSteel(ctx, x, y) {
        ctx.fillStyle = '#808080';
        ctx.fillRect(x, y, this.tileWidth, this.tileHeight);
        
        ctx.fillStyle = '#A0A0A0';
        ctx.fillRect(x + 4, y + 4, this.tileWidth - 8, this.tileHeight - 8);
        
        ctx.fillStyle = '#606060';
        ctx.fillRect(x + 8, y + 8, this.tileWidth - 16, this.tileHeight - 16);
        
        ctx.strokeStyle = '#404040';
        ctx.lineWidth = 2;
        ctx.strokeRect(x + 2, y + 2, this.tileWidth - 4, this.tileHeight - 4);
    }

    renderGrass(ctx, x, y) {
        ctx.fillStyle = '#228B22';
        ctx.fillRect(x, y, this.tileWidth, this.tileHeight);
        
        ctx.fillStyle = '#32CD32';
        for (let i = 0; i < 8; i++) {
            const gx = x + (i % 4) * 8 + 2;
            const gy = y + Math.floor(i / 4) * 16 + 4;
            ctx.fillRect(gx, gy, 4, 12);
        }
    }

    renderWater(ctx, x, y) {
        ctx.fillStyle = '#1E90FF';
        ctx.fillRect(x, y, this.tileWidth, this.tileHeight);
        
        ctx.fillStyle = '#87CEEB';
        for (let i = 0; i < 6; i++) {
            const wx = x + (i % 3) * 10 + 1;
            const wy = y + Math.floor(i / 3) * 16 + 4;
            ctx.fillRect(wx, wy, 8, 2);
        }
    }

    renderBase(ctx, x, y) {
        ctx.fillStyle = '#FFD700';
        ctx.fillRect(x, y, this.tileWidth, this.tileHeight);
        
        ctx.fillStyle = '#FFA500';
        ctx.beginPath();
        ctx.moveTo(x + this.tileWidth / 2, y + 4);
        ctx.lineTo(x + this.tileWidth - 4, y + this.tileHeight - 4);
        ctx.lineTo(x + 4, y + this.tileHeight - 4);
        ctx.closePath();
        ctx.fill();
        
        ctx.fillStyle = '#FFD700';
        ctx.font = '16px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('⚑', x + this.tileWidth / 2, y + this.tileHeight / 2 + 6);
    }

    checkCollision(rect) {
        const startCol = Math.floor(rect.x / this.tileWidth);
        const endCol = Math.floor((rect.x + rect.width - 1) / this.tileWidth);
        const startRow = Math.floor(rect.y / this.tileHeight);
        const endRow = Math.floor((rect.y + rect.height - 1) / this.tileHeight);
        
        for (let row = startRow; row <= endRow; row++) {
            for (let col = startCol; col <= endCol; col++) {
                if (row >= 0 && row < this.tiles.length &&
                    col >= 0 && col < this.tiles[0].length) {
                    const tile = this.tiles[row][col];
                    if (tile === TILE_TYPES.BRICK || 
                        tile === TILE_TYPES.STEEL || 
                        tile === TILE_TYPES.WATER ||
                        tile === TILE_TYPES.BASE) {
                        return true;
                    }
                }
            }
        }
        
        return false;
    }

    checkBulletCollision(bullet) {
        const col = Math.floor((bullet.x + bullet.width / 2) / this.tileWidth);
        const row = Math.floor((bullet.y + bullet.height / 2) / this.tileHeight);
        
        if (row >= 0 && row < this.tiles.length &&
            col >= 0 && col < this.tiles[0].length) {
            const tile = this.tiles[row][col];
            
            if (tile === TILE_TYPES.BRICK) {
                this.tiles[row][col] = TILE_TYPES.EMPTY;
                return { hit: true, destroyed: true, type: 'brick' };
            }
            
            if (tile === TILE_TYPES.STEEL) {
                return { hit: true, destroyed: false, type: 'steel' };
            }
            
            if (tile === TILE_TYPES.BASE) {
                return { hit: true, destroyed: true, type: 'base' };
            }
        }
        
        return { hit: false, destroyed: false, type: null };
    }

    isBaseDestroyed() {
        for (let y = 0; y < this.tiles.length; y++) {
            for (let x = 0; x < this.tiles[y].length; x++) {
                if (this.tiles[y][x] === TILE_TYPES.BASE) {
                    return false;
                }
            }
        }
        return true;
    }

    getSpawnPoints() {
        const points = [];
        const cols = this.tiles[0].length;
        
        points.push({ x: 0, y: 0 });
        points.push({ x: Math.floor(cols / 2) * this.tileWidth, y: 0 });
        points.push({ x: (cols - 1) * this.tileWidth, y: 0 });
        
        return points;
    }

    getPlayerSpawnPoint() {
        const cols = this.tiles[0].length;
        const rows = this.tiles.length;
        
        return {
            x: Math.floor(cols / 2) * this.tileWidth - 16,
            y: (rows - 2) * this.tileHeight
        };
    }
}

export { Map, TILE_TYPES, TILE_SIZE };