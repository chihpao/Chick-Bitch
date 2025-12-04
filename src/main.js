import Phaser from 'phaser';
import HomeScene from './HomeScene';
import GameScene from './GameScene';
import { registerSW } from 'virtual:pwa-register';

// Register Service Worker
const updateSW = registerSW({
    onNeedRefresh() {
        if (confirm('New content available. Reload?')) {
            updateSW(true);
        }
    },
});

const config = {
    type: Phaser.AUTO,
    width: window.innerWidth,
    height: window.innerHeight,
    parent: 'app',
    backgroundColor: '#f9f9f9',
    scale: {
        mode: Phaser.Scale.RESIZE,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    scene: [HomeScene, GameScene]
};

const game = new Phaser.Game(config);
