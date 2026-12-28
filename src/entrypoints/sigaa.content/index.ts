import { detectPage } from '@/core/detector.ts';
import { isExtensionEnabled } from '@/core/settings.ts';
import { getScreen } from '@/screens';
import { applyCloak, applyViewportMeta, mountApp, waitForOriginalDOM } from './mount.ts';
import '@/style.css';

export default defineContentScript({
    matches: ['*://*.edu.br/sigaa/*'],
    cssInjectionMode: 'ui',
    runAt: 'document_start',

    async main(ctx) {
        if (!(await isExtensionEnabled())) return;

        const cloak = applyCloak();
        const viewport = await applyViewportMeta();
        try {
            await waitForOriginalDOM();
            const currentPage = detectPage();
            if (getScreen(currentPage)) {
                await mountApp(ctx, currentPage);
            }
            else {
                viewport?.remove();
            }
        }
        finally {
            cloak.remove();
        }
    },
});