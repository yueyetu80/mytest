import { GameEngine } from './game/GameEngine.js';
import { Game } from './game/Game.js';

document.addEventListener('DOMContentLoaded', () => {
    const canvas = document.getElementById('gameCanvas');
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    const restartBtn = document.getElementById('restartBtn');
    const scoreDisplay = document.getElementById('score');
    const levelDisplay = document.getElementById('level');
    const livesDisplay = document.getElementById('lives');
    const enemiesDisplay = document.getElementById('enemies');
    const gameOverlay = document.getElementById('gameOverlay');
    const overlayTitle = document.getElementById('overlayTitle');
    const overlayText = document.getElementById('overlayText');
    
    const mobileControls = document.getElementById('mobileControls');
    const upBtn = document.getElementById('upBtn');
    const downBtn = document.getElementById('downBtn');
    const leftBtn = document.getElementById('leftBtn');
    const rightBtn = document.getElementById('rightBtn');
    const fireBtn = document.getElementById('fireBtn');
    
    const GAME_WIDTH = 640;
    const GAME_HEIGHT = 640;
    
    const gameEngine = new GameEngine(canvas);
    const game = new Game(canvas);
    
    function resizeCanvas() {
        const container = document.querySelector('.game-area');
        const containerWidth = container.clientWidth;
        const containerHeight = container.clientHeight;
        
        let scale = Math.min(containerWidth / GAME_WIDTH, containerHeight / GAME_HEIGHT, 1);
        
        canvas.style.transform = `scale(${scale})`;
        canvas.style.transformOrigin = 'top left';
    }
    
    function updateOverlay(state) {
        switch (state) {
            case 'idle':
                gameOverlay.style.display = 'flex';
                overlayTitle.textContent = '坦克大战';
                overlayText.textContent = '点击开始游戏按钮开始战斗！';
                break;
            case 'playing':
                gameOverlay.style.display = 'none';
                break;
            case 'paused':
                gameOverlay.style.display = 'flex';
                overlayTitle.textContent = '游戏暂停';
                overlayText.textContent = '按 P 键或点击暂停按钮继续游戏';
                break;
            case 'gameover':
                gameOverlay.style.display = 'flex';
                overlayTitle.textContent = '游戏结束';
                overlayText.textContent = `最终得分: ${game.score} | 关卡: ${game.level}`;
                break;
        }
    }
    
    game.onScoreUpdate = (score) => {
        scoreDisplay.textContent = score;
    };
    
    game.onLevelUpdate = (level) => {
        levelDisplay.textContent = level;
    };
    
    game.onLivesUpdate = (lives) => {
        livesDisplay.textContent = lives;
    };
    
    game.onEnemiesUpdate = (enemies) => {
        enemiesDisplay.textContent = enemies;
    };
    
    game.onGameStateChange = (state) => {
        updateOverlay(state);
        pauseBtn.textContent = state === 'paused' ? '继续游戏' : '暂停游戏';
    };
    
    startBtn.addEventListener('click', () => {
        game.start();
        gameEngine.start();
    });
    
    pauseBtn.addEventListener('click', () => {
        if (game.gameState === 'playing' || game.gameState === 'paused') {
            game.togglePause();
            gameEngine.pause();
        }
    });
    
    restartBtn.addEventListener('click', () => {
        gameEngine.stop();
        game.restart();
        updateOverlay('idle');
        scoreDisplay.textContent = '0';
        levelDisplay.textContent = '1';
        livesDisplay.textContent = '3';
        enemiesDisplay.textContent = '0';
    });
    
    function handleMobileBtnDown(action) {
        return () => {
            game.handleMobileInput(action);
        };
    }
    
    upBtn.addEventListener('touchstart', handleMobileBtnDown('up'), { passive: true });
    downBtn.addEventListener('touchstart', handleMobileBtnDown('down'), { passive: true });
    leftBtn.addEventListener('touchstart', handleMobileBtnDown('left'), { passive: true });
    rightBtn.addEventListener('touchstart', handleMobileBtnDown('right'), { passive: true });
    fireBtn.addEventListener('touchstart', handleMobileBtnDown('fire'), { passive: true });
    
    gameEngine.init(GAME_WIDTH, GAME_HEIGHT);
    
    gameEngine.setUpdateCallback((deltaTime) => {
        game.update(deltaTime);
    });
    
    gameEngine.setRenderCallback((ctx) => {
        game.render(ctx);
    });
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    
    updateOverlay('idle');
});