<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';
import { getOriginalAlerts } from '@/core/dom.parser.ts';

const initialAlerts = getOriginalAlerts();
const key = initialAlerts.join('|');
const alerts = ref(key !== sessionStorage.getItem('dismissed-alert') ? initialAlerts : []);

function closeAll() {
    sessionStorage.setItem('dismissed-alert', key);
    alerts.value = [];
}

function handleKeydown(event: KeyboardEvent) {
    if (event.key === 'Escape' && alerts.value.length) {
        closeAll();
    }
}

onMounted(() => window.addEventListener('keydown', handleKeydown));
onUnmounted(() => window.removeEventListener('keydown', handleKeydown));
</script>

<template>
    <div v-if="alerts.length" class="alerts-backdrop" @click.self="closeAll">
        <div class="alerts-dialog" role="alertdialog" aria-modal="true" aria-label="Aviso">
            <header class="dialog-header">
                <div class="dialog-heading">
                    <span class="dialog-icon" aria-hidden="true">!</span>
                    <h2>Aviso</h2>
                </div>
                <button type="button" class="dialog-close" aria-label="Fechar mensagem" @click="closeAll">
                    ×
                </button>
            </header>
            <ul class="alerts-list">
                <li v-for="lines in alerts" class="alert-item">
                    <p v-for="line in lines" class="alert-line">{{ line }}</p>
                </li>
            </ul>
            <footer class="dialog-footer">
                <button type="button" class="dialog-action" @click="closeAll">
                    Entendi
                </button>
            </footer>
        </div>
    </div>
</template>

<style scoped>
.alerts-backdrop {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 20px;
    background: oklch(from var(--color-navy-950) l c h / 0.45);
    backdrop-filter: blur(2px);

    @media print {
        display: none;
    }
}

.alerts-dialog {
    width: min(100%, 460px);
    display: flex;
    flex-direction: column;
    gap: 16px;
    padding: 20px 22px;
    background: var(--bg-page);
    border: 1px solid var(--border-default);
    border-top: 4px solid var(--color-accent-strong);
    border-radius: 14px;
    box-shadow: 0 20px 50px oklch(from var(--color-navy-950) l c h / 0.28);

    .dialog-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
    }

    .dialog-heading {
        display: flex;
        align-items: center;
        gap: 10px;

        & h2 {
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);
        }
    }

    .dialog-icon {
        width: 28px;
        height: 28px;
        flex-shrink: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 15px;
        font-weight: 800;
        color: var(--color-sunglow-900);
        background: var(--color-sunglow-100);
        border: 1px solid var(--color-sunglow-300);
        border-radius: 999px;
    }

    .dialog-close {
        width: 28px;
        height: 28px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 20px;
        line-height: 1;
        color: var(--text-muted);
        background: transparent;
        border: none;
        border-radius: 6px;
        cursor: pointer;

        &:hover {
            color: var(--text-primary);
            background: var(--color-gray-100);
        }
    }

    .alerts-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .alert-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
        padding: 12px 14px;
        background: var(--color-sunglow-50);
        border: 1px solid var(--color-sunglow-200);
        border-radius: 10px;
    }

    .alert-line {
        font-size: 13px;
        line-height: 1.45;
        color: var(--text-secondary);

        &:first-child {
            font-size: 14px;
            font-weight: 700;
            color: var(--text-primary);
        }
    }

    .dialog-footer {
        display: flex;
        justify-content: flex-end;
    }

    .dialog-action {
        padding: 8px 18px;
        font-size: 13px;
        font-weight: 600;
        color: var(--text-on-dark);
        background: var(--color-primary);
        border: none;
        border-radius: 8px;
        cursor: pointer;

        &:hover {
            background: var(--color-primary-hover);
        }
    }
}
</style>