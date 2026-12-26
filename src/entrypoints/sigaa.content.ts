import { createApp } from 'vue';
import App from '../App.vue';

import { detectPage } from '../core/detector.ts';
import { getScreen } from '@/screens';

import '../style.css';

const originalId = 'sigaa-dom';

function applyCloak() {
    const style = document.createElement('style');
    style.textContent = `
        html.background {
            background-image: none !important;
        }
        body {
            visibility: hidden !important;
        }
    `;
    document.documentElement.appendChild(style);
    return style;
}

function waitForBody(): Promise<void> {
    if (document.readyState !== 'loading' && document.body) {
        return Promise.resolve();
    }
    return new Promise((resolve) => {
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
    });
}

function wrapOriginalDOM() {
    if (document.getElementById(originalId) instanceof HTMLDivElement) {
        return;
    }

    const wrapper = document.createElement('div');
    wrapper.id = originalId;
    wrapper.style.position = 'fixed';
    wrapper.style.inset = '0';
    wrapper.style.opacity = '0';
    wrapper.style.visibility = 'hidden';
    wrapper.style.overflow = 'hidden';
    wrapper.style.pointerEvents = 'none';

    const nodes = Array.from(document.body.childNodes).filter(
        node => node.nodeName !== 'SCRIPT'
    );

    wrapper.append(...nodes);
    document.body.appendChild(wrapper);
}

export default defineContentScript({
    matches: ['*://*.edu.br/sigaa/*'],
    cssInjectionMode: 'ui',
    runAt: 'document_start',

    async main(ctx) {
        const cloak = applyCloak();

        try {
            await waitForBody();
            const currentPage = detectPage();
            if (getScreen(currentPage)) return;

            wrapOriginalDOM();
            const ui = await createShadowRootUi(ctx, {
                name: 'prettygaa-dom',
                position: 'inline',
                anchor: 'body',
                onMount(container) {
                    const app = createApp(App, { page: currentPage });
                    app.mount(container);
                    return app;
                },
                onRemove(app) {
                    app?.unmount();
                }
            });
            ui.mount();
        }
        finally {
            cloak.remove();
        }
    },
});