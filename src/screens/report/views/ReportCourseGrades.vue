<script setup lang="ts">
import { getCourseGrades } from '../report.parser.ts';

const grades = getCourseGrades();
</script>

<template>
    <div class="report-course-grades">
        <header class="grades-intro">
            <h1 class="course-title">{{ grades.courseTitle }}</h1>
            <div class="student-meta">
                <span class="student-registration">{{ grades.registration }}</span>
                <strong class="student-name">{{ grades.studentName }}</strong>
            </div>
        </header>
        <section class="grades-section">
            <h2 class="section-title">Notas e Fechamento</h2>
            <ul class="grades-list">
                <li v-for="col in grades.columns" class="grade-cell" :class="[col.type, { empty: col.isEmpty }]">
                    <span class="cell-label">{{ col.label }}</span>
                    <span class="cell-value">{{ col.value }}</span>
                </li>
            </ul>
        </section>
    </div>
</template>

<style scoped>
.report-course-grades {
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
        padding: 20px 0;
    }

    .grades-intro {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 18px 20px;
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-left: 4px solid var(--color-primary);
        border-radius: 12px;

        .course-title {
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);
        }

        .student-meta {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 6px 12px;
            font-size: 13px;

            .student-registration {
                padding: 2px 8px;
                font-size: 12px;
                font-weight: 600;
                color: var(--color-link);
                background: var(--color-navy-50);
                border: 1px solid var(--color-navy-200);
                border-radius: 999px;
            }

            .student-name {
                font-weight: 600;
                color: var(--text-secondary);
            }
        }
    }

    .grades-section {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .section-title {
        font-size: 15px;
        font-weight: 700;
        color: var(--text-primary);
    }

    .grades-list {
        display: grid;
        grid-auto-flow: column;
        grid-auto-columns: minmax(80px, 1fr);
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-radius: 12px;
        overflow-x: auto;
    }

    .grade-cell {
        display: flex;
        flex-direction: column;
        align-items: center;

        &.unit + .summary {
            border-left: 1px solid var(--color-gray-200);
        }

        .cell-label {
            width: 100%;
            padding: 12px 16px;
            text-align: center;
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.04em;
            text-transform: uppercase;
            white-space: nowrap;
            color: var(--text-muted);
            background: var(--bg-subtle);
            border-bottom: 1px solid var(--border-default);
        }

        .cell-value {
            margin: 12px 16px;
            padding: 4px 0;
            font-size: 14px;
            font-weight: 700;
            white-space: nowrap;
            color: var(--color-primary);
            border: 1px solid transparent;
        }

        &.empty .cell-value {
            font-weight: 500;
            color: var(--text-muted);
        }

        &.unit .cell-value {
            min-width: 44px;
            padding: 4px 10px;
            text-align: center;
            color: var(--color-link);
            background: var(--color-navy-50);
            border-color: var(--color-navy-200);
            border-radius: 999px;
        }

        &.unit.empty .cell-value {
            color: var(--text-muted);
            background: var(--bg-subtle);
            border-color: var(--border-default);
        }
    }

    @media screen and (max-width: 768px) {
        .grades-list {
            display: flex;
            flex-direction: column;
            overflow-x: visible;
        }

        .grade-cell {
            min-height: 44px;
            flex-direction: row;
            justify-content: space-between;
            gap: 12px;
            padding: 10px 16px;

            &:not(:last-child) {
                border-bottom: 1px solid var(--color-gray-200);
            }

            &.unit + .summary {
                border-left: none;
            }

            .cell-label {
                width: auto;
                padding: 0;
                text-align: left;
                background: transparent;
                border-bottom: none;
            }

            .cell-value {
                margin: 0;
                padding: 0;
                font-size: 13px;
                text-align: right;
                white-space: normal;
            }

            &.unit .cell-value {
                padding: 3px 10px;
            }
        }
    }
}
</style>