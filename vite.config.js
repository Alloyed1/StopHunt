import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    build: {
        emptyOutDir: false,
    },
    server: {
        host: 'localhost',
        port: 5173,
        cors: {
            origin: 'http://localhost:8000',
            credentials: true,
        },
        // Убираем HTTPS для локального запуска
        // https: {
        //     key: fs.readFileSync(keyPath),
        //     cert: fs.readFileSync(certPath),
        // },
        hmr: {
            host: 'localhost',
        }
    },
    css: {
        preprocessorOptions: {
            scss: {
                api: 'modern-compiler',
                silenceDeprecations: ['import'],
            },
        },
    },
    plugins: [
        laravel({
            input: [
                'resources/css/app.scss',
                'resources/js/index.jsx'
            ],
            refresh: true,
        }),
        react(),
    ],
});
