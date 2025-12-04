import Phaser from 'phaser';

export default class HomeScene extends Phaser.Scene {
    constructor() {
        super({ key: 'HomeScene' });
    }

    preload() {
        this.load.image('chick', '/main_character_01.png');
    }

    create() {
        const { width, height } = this.scale;
        const isMobile = width < 600;

        // Background Color (Pastel Pink/Orange inspired)
        this.cameras.main.setBackgroundColor('#FF9F68');

        // --- Header ---
        // Project Name
        this.add.text(20, 40, '小雞掰', {
            fontSize: '24px',
            color: '#000000',
            fontFamily: '"Noto Sans TC", sans-serif',
            fontStyle: 'bold'
        }).setOrigin(0, 0.5);

        // Menu Icon (Placeholder - 4 dots)
        const menuBtn = this.add.graphics();
        menuBtn.fillStyle(0x000000, 0.2);
        menuBtn.fillRoundedRect(width - 60, 20, 40, 40, 10);
        menuBtn.fillStyle(0xffffff, 1);
        // Draw 4 dots
        menuBtn.fillCircle(width - 50, 30, 3);
        menuBtn.fillCircle(width - 30, 30, 3);
        menuBtn.fillCircle(width - 50, 50, 3);
        menuBtn.fillCircle(width - 30, 50, 3);

        // --- Main Content ---

        // Character (Center)
        // Position it slightly above center to leave room for buttons
        const charY = height * 0.35;
        this.chick = this.add.sprite(width / 2, charY, 'chick');

        // Scale logic: fit width but max out at a reasonable size
        const targetCharWidth = width * 0.7;
        const scale = Math.min(targetCharWidth / this.chick.width, 1);
        this.chick.setScale(scale);

        // Title: "What's your mood like today"
        const titleY = charY + (this.chick.height * scale / 2) + 40;
        this.add.text(width / 2, titleY, '今天心情如何？', {
            fontSize: isMobile ? '32px' : '48px',
            color: '#FFFFFF',
            fontFamily: '"Noto Sans TC", sans-serif',
            fontStyle: '900',
            stroke: '#000000',
            strokeThickness: 0
        }).setOrigin(0.5);

        // Date
        const date = new Date();
        const monthNames = ["January", "February", "March", "April", "May", "June",
            "July", "August", "September", "October", "November", "December"
        ];
        const dateStr = `${date.getDate()} ${monthNames[date.getMonth()]}`;
        this.add.text(width / 2, titleY + 50, dateStr, {
            fontSize: '18px',
            color: '#FFFFFF',
            fontFamily: '"Noto Sans TC", sans-serif'
        }).setOrigin(0.5);

        // --- Footer / Mood Buttons ---
        const moods = [
            { label: '開心', color: 0xFFD700, key: 'joy' },
            { label: '焦慮', color: 0xFFA500, key: 'anxiety' },
            { label: '發呆', color: 0x87CEEB, key: 'distracted' },
            { label: '驚訝', color: 0xFF69B4, key: 'surprised' },
            { label: '平靜', color: 0x98FB98, key: 'calm' },
            { label: '生氣', color: 0xFF6347, key: 'angry' }
        ];

        // Grid layout for buttons
        const startY = height - 200; // Bottom area
        const btnWidth = (width - 60) / 3; // 3 columns, 20px padding
        const btnHeight = 50;
        const gap = 10;

        moods.forEach((mood, index) => {
            const col = index % 3;
            const row = Math.floor(index / 3);

            const x = 30 + col * (btnWidth + gap) + btnWidth / 2;
            const y = startY + row * (btnHeight + gap);

            this.createMoodButton(x, y, btnWidth, btnHeight, mood);
        });
    }

    createMoodButton(x, y, w, h, mood) {
        const container = this.add.container(x, y);

        // Button Background
        const bg = this.add.graphics();
        bg.fillStyle(0xffffff, 0.3); // Semi-transparent white
        bg.fillRoundedRect(-w / 2, -h / 2, w, h, 15);

        // Highlight for "Joy" (example, or random)
        if (mood.key === 'joy') {
            bg.clear();
            bg.fillStyle(mood.color, 1);
            bg.fillRoundedRect(-w / 2, -h / 2, w, h, 15);
        }

        // Text
        const text = this.add.text(0, 0, mood.label, {
            fontSize: '16px',
            color: mood.key === 'joy' ? '#000' : '#FFF',
            fontFamily: '"Noto Sans TC", sans-serif',
            fontStyle: 'bold'
        }).setOrigin(0.5);

        container.add([bg, text]);

        // Interaction
        const hitArea = new Phaser.Geom.Rectangle(-w / 2, -h / 2, w, h);
        container.setInteractive(hitArea, Phaser.Geom.Rectangle.Contains);

        container.on('pointerdown', () => {
            // Animation
            this.tweens.add({
                targets: container,
                scaleX: 0.9,
                scaleY: 0.9,
                duration: 100,
                yoyo: true
            });

            console.log(`Selected mood: ${mood.label}`);
            // Transition to GameScene after a short delay
            this.time.delayedCall(300, () => {
                this.scene.start('GameScene');
            });
        });
    }
}
