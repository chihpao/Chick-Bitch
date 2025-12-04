import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
    server: {
        port: 7456
    },
    plugins: [
        VitePWA({
            registerType: 'autoUpdate',
            includeAssets: ['icons/*.png', 'main_character_*.png'],
            manifest: {
                name: '小雞掰 PWA',
                short_name: '小雞掰',
                description: '一個可愛的互動式虛擬寵物遊戲',
                theme_color: '#4CAF50',
                background_color: '#f9f9f9',
                display: 'standalone',
                orientation: 'portrait',
                scope: './',
                start_url: './',
                icons: [
                    {
                        src: 'icons/icon-192x192.png',
                        sizes: '192x192',
                        type: 'image/png',
                        purpose: 'any maskable'
                    },
                    {
                        src: 'icons/icon-512x512.png',
                        sizes: '512x512',
                        type: 'image/png',
                        purpose: 'any maskable'
                    }
                ],
                shortcuts: [
                    {
                        name: "開始遊戲",
                        short_name: "開始",
                        description: "開始與小雞掰互動",
                        url: "./"
                    }
                ]
            }
        })
    ]
});
