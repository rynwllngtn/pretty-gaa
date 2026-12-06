<script setup lang="ts">
import { getAttendanceRecords, getAttendanceRules, getAttendanceSummary } from '../virtual.parser.ts';

const records = getAttendanceRecords();
const summary = getAttendanceSummary();
const rules = getAttendanceRules();
</script>

<template>
    <div class="virtual-attendance">
        <section class="attendance-records">
            <header class="section-header">
                <h2>Mapa de Frequências</h2>
                <span class="records-count">{{ records.length }} registros</span>
            </header>
            <ul v-if="records.length" class="records-list">
                <li v-for="record in records" class="record-item">
                    <span class="record-date">{{ record.date }}</span>
                    <span class="record-status" :class="{ pending: record.isPending }">
                        {{ record.status }}
                    </span>
                </li>
            </ul>
            <p v-else class="empty-state">Nenhum registro de frequência disponível.</p>
        </section>
        <aside v-if="summary.length || rules" class="attendance-details">
            <section v-if="summary.length" class="attendance-summary">
                <header class="section-header">
                    <h2>Resumo</h2>
                </header>
                <ul class="summary-list">
                    <li v-for="item in summary" class="summary-item">
                        <span class="summary-label">{{ item.label }}</span>
                        <strong class="summary-value">{{ item.value }}</strong>
                    </li>
                </ul>
            </section>
            <details v-if="rules" class="rules-details">
                <summary class="rules-summary">
                    <span>Regras de frequência</span>
                    <span class="rules-symbol" aria-hidden="true">›</span>
                </summary>
                <p class="rules-text">{{ rules }}</p>
            </details>
        </aside>
    </div>
</template>

<style scoped>
.virtual-attendance {
    display: grid;
    grid-template-columns: minmax(0, 2fr) 1fr;
    gap: 24px;
    align-items: start;
    padding: 28px 32px 32px;

    @media (max-width: 960px) {
        grid-template-columns: 1fr;
    }

    @media (max-width: 768px) {
        padding: 20px;
    }

    .attendance-records,
    .attendance-summary {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .attendance-details {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    .section-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;

        & h2 {
            font-size: 15px;
            font-weight: 700;
            color: var(--text-primary);
        }

        .records-count {
            font-size: 12px;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    .records-list {
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-radius: 12px;
        overflow: hidden;
    }

    .record-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 9px 16px;

        &:not(:last-child) {
            border-bottom: 1px solid var(--color-gray-200);
        }

        &:nth-child(even) {
            background: var(--bg-subtle);
        }

        .record-date {
            font-size: 13px;
            font-weight: 600;
            color: var(--text-primary);
        }

        .record-status {
            padding: 3px 10px;
            font-size: 12px;
            font-weight: 600;
            color: var(--color-link);
            background: var(--color-navy-50);
            border: 1px solid var(--color-navy-200);
            border-radius: 999px;

            &.pending {
                color: var(--color-sunglow-800);
                background: var(--color-sunglow-100);
                border-color: var(--color-sunglow-300);
            }
        }
    }

    .summary-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    .summary-item {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        padding: 14px 16px;
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-radius: 12px;

        .summary-label {
            font-size: 13px;
            color: var(--text-secondary);
        }

        .summary-value {
            flex-shrink: 0;
            font-size: 15px;
            font-weight: 700;
            color: var(--color-primary);
        }
    }

    .rules-details {
        padding: 16px 18px;
        background: var(--color-sunglow-50);
        border: 1px solid var(--color-sunglow-200);
        border-left: 4px solid var(--color-accent-strong);
        border-radius: 12px;

        &[open] .rules-symbol {
            transform: rotate(90deg);
        }

        .rules-summary {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            font-size: 14px;
            font-weight: 700;
            color: var(--text-primary);
            cursor: pointer;
            user-select: none;
            list-style: none;

            &::-webkit-details-marker {
                display: none;
            }
        }

        .rules-symbol {
            font-size: 18px;
            line-height: 1;
            color: var(--color-sunglow-800);
            transition: transform 0.15s ease;
        }

        .rules-text {
            margin-top: 12px;
            padding-top: 12px;
            border-top: 1px solid var(--color-sunglow-200);
            font-size: 13px;
            line-height: 1.6;
            color: var(--text-secondary);
        }
    }

    .empty-state {
        padding: 20px 16px;
        text-align: center;
        font-size: 13px;
        color: var(--text-muted);
        border: 1px dashed var(--border-default);
        border-radius: 12px;
    }
}
</style>