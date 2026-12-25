<script setup lang="ts">
import { getEnrollmentCertificate } from '../report.parser.ts';

const enrollment = getEnrollmentCertificate();
</script>

<template>
    <div class="report-enrollment">
        <header class="enrollment-intro">
            <h1 class="report-title">{{ enrollment.title }}</h1>
            <dl class="student-info">
                <div v-for="item in enrollment.info" class="info-item">
                    <dt>{{ item.label }}</dt>
                    <dd>{{ item.value }}</dd>
                </div>
            </dl>
        </header>
        <section class="enrollment-section">
            <h2 class="section-title">{{ enrollment.coursesTitle }}</h2>
            <div class="table-card">
                <table class="courses-table">
                    <thead>
                        <tr>
                            <th v-for="header in enrollment.courseHeaders">{{ header }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="course in enrollment.courses">
                            <td class="course-code">{{ course.code }}</td>
                            <td>
                                <div class="course-main">
                                    <strong class="course-name">{{ course.name }}</strong>
                                    <span class="course-teachers">{{ course.teachers }}</span>
                                    <div class="course-meta">
                                        <span>{{ course.type }}</span>
                                        <span v-if="course.location">{{ course.location }}</span>
                                    </div>
                                </div>
                            </td>
                            <td class="course-class">{{ course.classCode }}</td>
                            <td class="course-status">
                                <span class="status-pill">{{ course.status }}</span>
                            </td>
                            <td class="course-schedule">{{ course.schedule }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
        <section v-if="enrollment.schedule.slots.length" class="enrollment-section">
            <h2 class="section-title">{{ enrollment.scheduleTitle }}</h2>
            <div class="table-card">
                <table class="schedule-table">
                    <thead>
                        <tr>
                            <th v-for="(header, i) in enrollment.schedule.headers" :class="{ time: i === 0 }">
                                {{ header }}
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in enrollment.schedule.slots">
                            <td v-for="cell in row" :class="[cell.type, { empty: cell.isEmpty }]">
                                <span>{{ cell.value }}</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </section>
        <section class="auth-card">
            <h2 class="auth-title">{{ enrollment.auth.title }}</h2>
            <p class="auth-text">{{ enrollment.auth.text }}</p>
            <div class="auth-meta">
                <a :href="enrollment.auth.url"
                   target="_blank"
                   rel="noopener noreferrer"
                   class="auth-link"
                >
                    {{ enrollment.auth.url }}
                </a>
                <span class="auth-code">{{ enrollment.auth.code }}</span>
            </div>
        </section>
    </div>
</template>

<style scoped>
.report-enrollment {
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
        gap: 14px;
        padding: 14px 0;
    }

    .enrollment-intro {
        display: flex;
        flex-direction: column;
        gap: 14px;
        padding: 18px 20px;
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-left: 4px solid var(--color-primary);
        border-radius: 12px;

        @media print {
            gap: 10px;
            padding: 12px 14px;
        }

        .report-title {
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);
        }

        .student-info {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 10px 20px;

            .info-item {
                display: flex;
                flex-direction: column;
                gap: 2px;
            }

            & dt {
                font-size: 11px;
                font-weight: 600;
                letter-spacing: 0.04em;
                text-transform: uppercase;
                color: var(--text-muted);
            }

            & dd {
                font-size: 13px;
                font-weight: 600;
                color: var(--text-secondary);
            }
        }
    }

    .enrollment-section {
        display: flex;
        flex-direction: column;
        gap: 10px;

        @media print {
            gap: 6px;
            break-inside: avoid;
        }
    }

    .section-title {
        font-size: 15px;
        font-weight: 700;
        color: var(--text-primary);

        @media print {
            font-size: 13px;
        }
    }

    .table-card {
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-radius: 12px;
        overflow-x: auto;
    }

    .courses-table,
    .schedule-table {
        width: 100%;
        border-collapse: collapse;

        & thead th {
            padding: 10px 12px;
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
            padding: 11px 12px;
            font-size: 13px;
            color: var(--text-primary);
        }
    }

    .courses-table {
        min-width: 780px;

        & thead th {
            text-align: center;

            &:nth-child(2),
            &:last-child {
                text-align: left;
            }
        }

        .course-code,
        .course-class,
        .course-status {
            text-align: center;
            white-space: nowrap;
        }

        .course-code {
            font-variant-numeric: tabular-nums;
            color: var(--text-muted);
        }

        .course-main {
            display: flex;
            flex-direction: column;
            gap: 3px;

            .course-name {
                font-size: 13px;
                font-weight: 700;
                color: var(--text-primary);
            }

            .course-teachers {
                font-size: 12px;
                color: var(--text-secondary);
            }

            .course-meta {
                display: flex;
                flex-wrap: wrap;
                gap: 4px 12px;
                font-size: 11px;
                color: var(--text-muted);
            }
        }

        .course-class {
            font-weight: 600;
            font-variant-numeric: tabular-nums;
        }

        .status-pill {
            display: inline-block;
            padding: 3px 9px;
            font-size: 11px;
            font-weight: 700;
            color: var(--color-link);
            background: var(--color-navy-50);
            border: 1px solid var(--color-navy-200);
            border-radius: 999px;
        }

        .course-schedule {
            max-width: 240px;
            font-size: 12px;
            color: var(--text-secondary);
        }

        @media print {
            min-width: 0;

            & thead th,
            & tbody td {
                padding: 6px 8px;
                font-size: 11px;
            }

            .course-main .course-name {
                font-size: 11px;
            }

            .course-main .course-teachers,
            .course-schedule {
                font-size: 10px;
            }

            .course-main .course-meta,
            .status-pill {
                font-size: 9px;
            }
        }
    }

    .schedule-table {
        min-width: 680px;
        table-layout: fixed;

        & th,
        & td {
            text-align: center;
            white-space: nowrap;

            &.time {
                width: 124px;
                font-weight: 600;
                font-variant-numeric: tabular-nums;
                color: var(--text-secondary);
            }
        }

        & tbody td.day {
            & span {
                display: inline-block;
                padding: 3px 8px;
                font-size: 12px;
                font-weight: 700;
                font-variant-numeric: tabular-nums;
                color: var(--color-link);
                background: var(--color-navy-50);
                border: 1px solid var(--color-navy-200);
                border-radius: 999px;
            }

            &.empty span {
                padding: 0;
                font-weight: 500;
                color: var(--text-muted);
                background: transparent;
                border-color: transparent;
            }
        }

        @media print {
            min-width: 0;

            & thead th,
            & tbody td {
                padding: 6px 4px;
                font-size: 10px;

                &.time {
                    width: 88px;
                }
            }

            & tbody td.day span {
                padding: 2px 6px;
                font-size: 10px;
            }
        }
    }

    .auth-card {
        display: flex;
        flex-direction: column;
        gap: 8px;
        padding: 16px 20px;
        background: var(--color-sunglow-50);
        border: 1px solid var(--color-sunglow-200);
        border-left: 4px solid var(--color-accent-strong);
        border-radius: 12px;

        @media print {
            padding: 10px 14px;
            break-inside: avoid;
        }

        .auth-title {
            font-size: 13px;
            font-weight: 700;
            letter-spacing: 0.04em;
            color: var(--color-sunglow-900);
        }

        .auth-text {
            font-size: 12px;
            line-height: 1.5;
            color: var(--text-secondary);
        }

        .auth-meta {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 8px 16px;
            flex-wrap: wrap;
            padding-top: 6px;
            border-top: 1px solid var(--color-sunglow-200);
        }

        .auth-link {
            font-size: 12px;
            font-weight: 600;
            color: var(--color-link);
            overflow-wrap: anywhere;

            &:hover {
                text-decoration: underline;
            }
        }

        .auth-code {
            padding: 3px 10px;
            font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
            font-size: 12px;
            font-weight: 700;
            color: var(--color-sunglow-900);
            background: var(--color-sunglow-100);
            border: 1px solid var(--color-sunglow-300);
            border-radius: 6px;
        }
    }
}
</style>