import Phaser from 'phaser';

export default class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    preload() {
        this.load.image('chick', '/main_character_01.png');
    }

    create() {
        const { width, height } = this.scale;

        // Add character to the center of the screen
        this.chick = this.add.sprite(width / 2, height / 2, 'chick');

        // Scale down if too big (assuming mobile first)
        const scale = Math.min(width / this.chick.width, height / this.chick.height) * 0.8;
        this.chick.setScale(scale);

        // Add some text
        this.add.text(width / 2, height * 0.1, '小雞掰 PWA', {
            fontSize: '32px',
            color: '#333',
            fontFamily: 'Arial'
        }).setOrigin(0.5);

        // Simple interaction: Bounce on click
        this.chick.setInteractive();
        this.chick.on('pointerdown', () => {
            this.tweens.add({
                targets: this.chick,
                y: this.chick.y - 50,
                duration: 200,
                yoyo: true,
                ease: 'Power1'
            });
        });
    }

    update() {
        // Game loop logic here
    }
}
