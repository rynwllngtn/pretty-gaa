import { createApp } from 'vue';
import { createShadowRootUi } from 'wxt/utils/content-script-ui/shadow-root';
import type { ContentScriptContext } from 'wxt/utils/content-script-context';

import App from '@/App.vue';
import type { Pages } from '@/core/detector.ts';

const ORIGINAL_DOM = 'sigaa-dom';
const APP_NAME = 'prettygaa-dom';

const CLOAK_STYLE = `
    html:root, html:root.background {
        min-height: 100vh !important;
        background-color: oklch(98.5% 0.002 247.839) !important;
        background: linear-gradient(
            to right,
            oklch(26.75% 0.058 266.3) clamp(310px, 30%, 410px),
            oklch(98.5% 0.002 247.839) clamp(310px, 30%, 410px)
        ) !important;
    }
    @media (max-width: 768px) {
        html:root, html:root.background {
            background-image: none !important;
        }
    }
    body {
        visibility: hidden !important;
    }
`;

const WRAPPER_STYLE = {
    position: 'fixed',
    inset: '0',
    opacity: '0',
    visibility: 'hidden',
    overflow: 'hidden',
    pointerEvents: 'none',
};

export function applyCloak() {
    const style = document.createElement('style');
    style.textContent = CLOAK_STYLE;
    document.documentElement.appendChild(style);
    return style;
}

export function waitForOriginalDOM() {
    if (document.readyState !== 'loading') {
        return Promise.resolve();
    }
    return new Promise<void>((resolve) => {
        document.addEventListener('DOMContentLoaded', () => resolve(), { once: true });
    });
}

function wrapOriginalDOM() {
    if (document.getElementById(ORIGINAL_DOM)) return;

    const wrapper = document.createElement('div');
    wrapper.id = ORIGINAL_DOM;
    Object.assign(wrapper.style, WRAPPER_STYLE);

    const nodes = Array.from(document.body.childNodes).filter(
        (node) => node.nodeName !== 'SCRIPT',
    );
    wrapper.append(...nodes);
    document.body.appendChild(wrapper);
}

export async function mountApp(ctx: ContentScriptContext, page: Pages) {
    wrapOriginalDOM();
    const ui = await createShadowRootUi(ctx, {
        name: APP_NAME,
        position: 'inline',
        anchor: 'body',
        onMount(container) {
            const app = createApp(App, { page });
            app.mount(container);
            return app;
        },
        onRemove(app) {
            app?.unmount();
        },
    });
    ui.mount();
}