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
        const cloak = applyCloak();

        try {
            if (!(await isExtensionEnabled())) return;

            const viewport = await applyViewportMeta();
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