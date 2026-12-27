<script setup lang="ts">
import { getReportHeaderInfo } from '../report.parser.ts';

const header = getReportHeaderInfo();
</script>

<template>
    <header class="report-header">
        <div class="header-inner">
            <div class="header-brand">
                <div class="sigaa-name">
                    <strong>SIGAA</strong>
                    <span>UFCG</span>
                </div>
                <span v-if="header.issuedAt" class="issued-at">{{ header.issuedAt }}</span>
            </div>
            <div class="header-actions">
                <button type="button" class="action-button" @click="header.goBack()">
                    Voltar
                </button>
                <button type="button" class="action-button primary" @click="header.print()">
                    Imprimir
                </button>
            </div>
        </div>
    </header>
</template>

<style scoped>
.report-header {
    color: var(--text-on-dark);
    background: linear-gradient(135deg, var(--bg-sidebar-top) 0%, var(--bg-sidebar-bottom) 100%);
    border-bottom: 3px solid var(--color-accent-strong);

    .header-inner {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px 24px;
        width: 100%;
        max-width: 1120px;
        margin: 0 auto;
        padding: 16px 32px;

        @media screen and (max-width: 768px) {
            flex-direction: column;
            align-items: stretch;
            gap: 12px;
            padding: 14px 20px;
        }
    }

    .header-brand {
        display: flex;
        align-items: baseline;
        gap: 12px;
        flex-wrap: wrap;

        @media screen and (max-width: 768px) {
            justify-content: space-between;
        }

        .sigaa-name {
            display: flex;
            align-items: baseline;
            gap: 8px;

            & strong {
                font-size: 20px;
                font-weight: 800;
            }

            & span {
                font-size: 12px;
                font-weight: 700;
                letter-spacing: 0.1em;
                color: var(--color-accent);
            }
        }

        .issued-at {
            font-size: 12px;
            color: var(--text-on-dark-muted);
        }
    }

    .header-actions {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;

        @media screen and (max-width: 768px) {
            justify-content: space-between;
        }

        .action-button {
            padding: 8px 14px;
            font-size: 13px;
            font-weight: 600;
            color: var(--text-on-dark-muted);
            background: var(--bg-sidebar-surface);
            border: 1px solid var(--border-on-dark);
            border-radius: 8px;
            cursor: pointer;
            transition: background-color 0.15s ease, color 0.15s ease, border-color 0.15s ease;

            &:hover {
                color: var(--text-on-dark);
                background: var(--bg-sidebar-hover);
                border-color: var(--border-on-dark-strong);
            }

            &.primary {
                color: var(--color-navy-950);
                background: var(--color-accent);
                border-color: var(--color-accent);

                &:hover {
                    background: var(--color-accent-strong);
                    border-color: var(--color-accent-strong);
                }
            }
        }
    }

    @media print {
        color: var(--text-primary);
        background: var(--bg-page);
        border-bottom: 1px solid var(--border-default);

        .header-brand .issued-at {
            color: var(--text-muted);
        }

        .header-actions {
            display: none;
        }
    }
}
</style>