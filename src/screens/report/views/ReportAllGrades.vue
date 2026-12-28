<script setup lang="ts">
import { getAllGrades } from '../report.parser.ts';

const grades = getAllGrades();
</script>

<template>
    <div class="report-all-grades">
        <header class="grades-intro">
            <h1 class="report-title">{{ grades.title }}</h1>
            <dl class="student-info">
                <div v-for="item in grades.info" class="info-item">
                    <dt>{{ item.label }}</dt>
                    <dd>{{ item.value }}</dd>
                </div>
            </dl>
        </header>
        <section v-for="semester in grades.semesters" class="semester-section">
            <header class="section-header">
                <h2>{{ semester.period }}</h2>
                <span class="courses-count">{{ semester.rows.length }} disciplinas</span>
            </header>
            <div class="table-card">
                <table class="grades-table">
                    <thead>
                        <tr>
                            <th v-for="header in semester.headers" :class="header.type">
                                {{ header.label }}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in semester.rows">
                            <td v-for="(cell, i) in row" :class="[cell.type, { empty: cell.isEmpty }]">
                                <span class="cell-label">{{ semester.headers[i]?.label }}</span>
                                <span class="cell-value">{{ cell.value }}</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
    </div>
</template>

<style scoped>
.report-all-grades {
    display: flex;
    flex-direction: column;
    gap: 24px;
    width: 100%;
    max-width: 1120px;
    margin: 0 auto;
    padding: 28px 32px 32px;

    @media (max-width: 768px) {
        padding: 20px;
    }

    @media print {
        gap: 18px;
        padding: 20px 0;
    }

    .grades-intro {
        display: flex;
        flex-direction: column;
        gap: 10px;
        padding: 18px 20px;
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-left: 4px solid var(--color-primary);
        border-radius: 12px;

        .report-title {
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);
        }

        .student-info {
            display: flex;
            flex-wrap: wrap;
            gap: 8px 24px;
            font-size: 13px;

            .info-item {
                display: flex;
                align-items: baseline;
                gap: 6px;
            }

            & dt {
                font-weight: 600;
                color: var(--text-muted);
            }

            & dd {
                font-weight: 600;
                color: var(--text-secondary);
            }
        }
    }

    .semester-section {
        display: flex;
        flex-direction: column;
        gap: 10px;

        @media print {
            break-inside: avoid;
        }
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

        .courses-count {
            font-size: 12px;
            font-weight: 600;
            color: var(--text-muted);
        }
    }

    .table-card {
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-radius: 12px;
        overflow-x: auto;
    }

    .grades-table {
        width: 100%;
        min-width: 900px;
        table-layout: fixed;
        border-collapse: collapse;

        & th,
        & td {
            padding: 10px 8px;
            text-align: center;
            white-space: nowrap;

            &.code,
            &.subject {
                text-align: left;
            }

            &.code {
                width: 84px;
                padding-left: 14px;
            }

            &.subject {
                white-space: normal;
            }

            &.unit {
                width: 96px;
            }

            &.summary:nth-last-child(4),
            &.summary:nth-last-child(2) {
                width: 68px;
            }

            &.summary:nth-last-child(3) {
                width: 96px;
            }

            &.summary:last-child {
                width: 150px;
                padding-right: 14px;
                white-space: normal;
            }

            &.subject + .unit,
            &:not(.summary) + .summary {
                border-left: 1px solid var(--color-gray-200);
            }
        }

        & thead th {
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            color: var(--text-muted);
            background: var(--bg-subtle);
            border-bottom: 1px solid var(--border-default);
        }

        & tbody tr {
            &:not(:last-child) td {
                border-bottom: 1px solid var(--color-gray-200);
            }

            &:nth-child(even) {
                background: var(--bg-subtle);
            }
        }

        & tbody td {
            font-size: 13px;
            color: var(--text-primary);

            .cell-label {
                display: none;
            }

            &.code {
                font-variant-numeric: tabular-nums;
                color: var(--text-muted);
            }

            &.subject {
                font-weight: 600;
                color: var(--text-primary);
            }

            &.unit .cell-value {
                display: inline-block;
                min-width: 44px;
                padding: 3px 10px;
                font-weight: 700;
                text-align: center;
                color: var(--color-link);
                background: var(--color-navy-50);
                border: 1px solid var(--color-navy-200);
                border-radius: 999px;
            }

            &.summary .cell-value {
                font-weight: 700;
                color: var(--color-primary);
            }

            &.summary:last-child .cell-value {
                font-size: 11px;
            }

            &.empty .cell-value {
                font-weight: 500;
                color: var(--text-muted);
            }

            &.unit.empty .cell-value {
                background: var(--bg-subtle);
                border-color: var(--border-default);
            }
        }

        @media print {
            min-width: 0;

            & th,
            & td {
                padding: 7px 4px;

                &.code {
                    width: 60px;
                    padding-left: 8px;
                }

                &.unit {
                    width: 70px;
                }

                &.summary:nth-last-child(4),
                &.summary:nth-last-child(2) {
                    width: 48px;
                }

                &.summary:nth-last-child(3) {
                    width: 72px;
                }

                &.summary:last-child {
                    width: 98px;
                    padding-right: 8px;
                }
            }

            & thead th {
                font-size: 9px;
                letter-spacing: 0.02em;
            }

            & tbody td {
                font-size: 11px;
            }
        }
    }

    @media screen and (max-width: 768px) {
        .table-card {
            background: transparent;
            border: none;
            overflow-x: visible;
        }

        .grades-table {
            display: block;
            min-width: 0;

            & thead {
                display: none;
            }

            & tbody {
                display: flex;
                flex-direction: column;
                gap: 12px;

                & tr {
                    display: flex;
                    flex-direction: column;
                    background: var(--bg-page);
                    border: 1px solid var(--border-default);
                    border-radius: 12px;
                    overflow: hidden;

                    &:nth-child(even) {
                        background: var(--bg-page);
                    }

                    &:not(:last-child) td.code,
                    &:not(:last-child) td:last-child {
                        border-bottom: none;
                    }
                }

                & td {
                    min-height: 44px;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 12px;
                    padding: 10px 16px;
                    text-align: right;
                    white-space: normal;
                    border-bottom: 1px solid var(--color-gray-200);

                    &:last-child {
                        border-bottom: none;
                    }

                    &.code,
                    &.unit,
                    &.summary:nth-last-child(4),
                    &.summary:nth-last-child(2),
                    &.summary:nth-last-child(3),
                    &.summary:last-child {
                        width: auto;
                    }

                    &.subject + .unit,
                    &:not(.summary) + .summary {
                        border-left: none;
                    }

                    &.code {
                        order: -2;
                        min-height: 0;
                        padding: 14px 16px 0;
                        font-size: 11px;
                        font-weight: 600;
                        text-align: left;
                        background: var(--bg-subtle);
                        border-bottom: none;
                    }

                    &.subject {
                        order: -1;
                        min-height: 0;
                        padding: 2px 16px 12px;
                        font-size: 14px;
                        text-align: left;
                        background: var(--bg-subtle);
                        border-bottom: 1px solid var(--border-default);
                    }

                    &.summary:last-child {
                        padding-right: 16px;

                        .cell-value {
                            font-size: 13px;
                        }
                    }

                    .cell-label {
                        display: block;
                        font-size: 12px;
                        font-weight: 700;
                        letter-spacing: 0.04em;
                        text-transform: uppercase;
                        text-align: left;
                        color: var(--text-muted);
                    }

                    &.code .cell-label,
                    &.subject .cell-label {
                        display: none;
                    }
                }
            }
        }
    }
}
</style>
