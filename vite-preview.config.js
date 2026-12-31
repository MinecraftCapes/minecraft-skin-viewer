import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { cloudflare } from '@cloudflare/vite-plugin'

export default defineConfig({
    resolve: {
        alias: [{ find: /^three$/, replacement: 'three/src/Three.js' }],
    },
    plugins: [vue(), cloudflare()],
    build: {
        outDir: './example',
    },
})
