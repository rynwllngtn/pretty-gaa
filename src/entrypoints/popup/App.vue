<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { browser } from 'wxt/browser';
import { isExtensionEnabled, setExtensionEnabled } from '@/core/settings.ts';

const version = browser.runtime.getManifest().version;
const enabled = ref(true);
const ready = ref(false);

onMounted(async () => {
    enabled.value = await isExtensionEnabled();
    ready.value = true;
});

async function toggleEnabled() {
    const next = !enabled.value;
    await setExtensionEnabled(next);
    enabled.value = next;

    const [tab] = await browser.tabs.query({ active: true, currentWindow: true });
    if (tab?.id) {
        await browser.tabs.reload(tab.id);
    }
}
</script>

<template>
    <div class="popup">
        <header class="brand">
            <strong>PrettyGaa</strong>
            <span>UFCG</span>
        </header>
        <button
            type="button"
            class="toggle-btn"
            :class="{ inactive: !enabled }"
            :disabled="!ready"
            @click="toggleEnabled"
        >
            {{ enabled ? 'Desativar interface' : 'Ativar interface' }}
        </button>
        <footer class="popup-footer">
            PrettyGaa • v{{ version }} •
            <a href="https://github.com/rynwllngtn/pretty-gaa" target="_blank" rel="noopener noreferrer">
                GitHub
            </a>
        </footer>
    </div>
</template>

<style scoped>
.popup {
    width: 260px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    padding: 14px 16px 12px;
    background-color: var(--bg-subtle);
    background-image:
        radial-gradient(ellipse 65% 65% at 50% 48%, var(--bg-subtle) 40%, oklch(from var(--bg-subtle) l c h / 0) 85%),
        radial-gradient(oklch(from var(--color-gray-400) l c h / 0.3) 1px, transparent 1px),
        radial-gradient(oklch(from var(--color-gray-400) l c h / 0.3) 1px, transparent 1px);
    background-position: 0 0, 0 0, 6px 6px;
    background-size: 100% 100%, 12px 12px, 12px 12px;
    border-top: 3px solid var(--color-accent-strong);
}

.brand {
    display: flex;
    align-items: baseline;
    gap: 6px;

    & strong {
        font-size: 16px;
        font-weight: 800;
        color: var(--color-primary);
    }

    & span {
        font-size: 10px;
        font-weight: 800;
        letter-spacing: 0.1em;
        color: var(--color-accent-strong);
    }
}

.toggle-btn {
    width: 100%;
    padding: 8px 14px;
    font-size: 12px;
    font-weight: 600;
    color: var(--text-primary);
    background: var(--bg-page);
    border: 1px solid var(--border-default);
    border-radius: 7px;
    cursor: pointer;
    transition: background-color 0.15s ease, border-color 0.15s ease;

    &:hover {
        border-color: var(--border-focus);
    }

    &.inactive {
        color: var(--text-on-dark);
        background: var(--color-primary);
        border-color: var(--color-primary);

        &:hover {
            background: var(--color-primary-hover);
            border-color: var(--color-primary-hover);
        }
    }
}

.popup-footer {
    text-align: center;
    font-size: 11px;
    color: var(--text-muted);

    & a {
        color: var(--color-link);
        font-weight: 600;

        &:hover {
            text-decoration: underline;
        }
    }
}
</style>