import { detectPage } from '@/core/detector.ts';
import { getScreen } from '@/screens';
import { applyCloak, mountApp, waitForOriginalDOM } from './mount.ts';
import '@/style.css';

export default defineContentScript({
    matches: ['*://*.edu.br/sigaa/*'],
    cssInjectionMode: 'ui',
    runAt: 'document_start',

    async main(ctx) {
        const cloak = applyCloak();
        try {
            await waitForOriginalDOM();
            const currentPage = detectPage();
            if (getScreen(currentPage)) {
                await mountApp(ctx, currentPage);
            }
        }
        finally {
            cloak.remove();
        }
    },
});