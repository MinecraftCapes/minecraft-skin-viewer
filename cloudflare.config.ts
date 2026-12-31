import { defineConfig } from 'cf/config'

export default defineConfig(() => {
    return {
        worker: {
            name: 'minecraft-skin-viewer',
            compatibilityDate: '2026-12-31',
            assets: {
                notFoundHandling: 'single-page-application',
            },
        },
    }
})