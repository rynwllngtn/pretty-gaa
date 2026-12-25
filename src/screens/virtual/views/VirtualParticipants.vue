<script setup lang="ts">
import {getParticipantGroups} from '../virtual.parser.ts';

const groups = getParticipantGroups();
</script>

<template>
    <div class="virtual-participants">
        <section v-for="group in groups" class="participants-group">
            <h2 class="group-title">{{ group.title }}</h2>
            <ul v-if="group.isTeacherGroup" class="teachers-list">
                <li v-for="teacher in group.participants" class="teacher-card">
                    <img class="participant-avatar teacher-avatar"
                         :src="teacher.avatarUrl" :alt="teacher.name" loading="lazy"/>
                    <div class="teacher-info">
                        <a v-if="teacher.profileUrl"
                           :href="teacher.profileUrl"
                           target="_blank"
                           rel="noopener noreferrer"
                           class="teacher-name link"
                        >
                            {{ teacher.name }}
                        </a>
                        <strong v-else class="teacher-name">{{ teacher.name }}</strong>
                        <dl class="teacher-details">
                            <div v-for="detail in teacher.details" class="detail-item">
                                <dt>{{ detail.label }}</dt>
                                <dd>{{ detail.value }}</dd>
                            </div>
                        </dl>
                    </div>
                </li>
            </ul>
            <ul v-else class="students-list">
                <li v-for="student in group.participants" class="student-card">
                    <img class="participant-avatar student-avatar"
                         :src="student.avatarUrl" :alt="student.name" loading="lazy"/>
                    <div class="student-info">
                        <div class="student-head">
                            <strong class="student-name">{{ student.name }}</strong>
                            <span class="student-registration">{{ student.registration }}</span>
                        </div>
                        <p class="student-course">{{ student.course }}</p>
                        <p v-if="student.email" class="student-email">{{ student.email }}</p>
                    </div>
                </li>
            </ul>
        </section>
    </div>
</template>

<style scoped>
.virtual-participants {
    display: flex;
    flex-direction: column;
    gap: 24px;
    padding: 28px 32px 32px;

    @media (max-width: 768px) {
        padding: 20px;
    }

    .participants-group {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .group-title {
        font-size: 15px;
        font-weight: 700;
        color: var(--text-primary);
    }

    .participant-avatar {
        flex-shrink: 0;
        display: block;
        object-fit: cover;
        object-position: center 20%;
        background: var(--color-gray-100);
        border: 1px solid var(--border-default);
        border-radius: 999px;
    }

    .teachers-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .teacher-card {
        display: flex;
        align-items: center;
        gap: 18px;
        padding: 18px 20px;
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-left: 4px solid var(--color-primary);
        border-radius: 12px;

        @media (max-width: 560px) {
            flex-direction: column;
            align-items: flex-start;
        }

        .teacher-avatar {
            width: 68px;
            height: 68px;
        }

        .teacher-info {
            flex: 1;
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 12px;
        }

        .teacher-name {
            align-self: flex-start;
            font-size: 15px;
            font-weight: 700;
            color: var(--text-primary);

            &.link {
                color: var(--color-link);

                &:hover {
                    text-decoration: underline;
                }
            }
        }

        .teacher-details {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 8px 20px;

            .detail-item {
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
                color: var(--text-secondary);
                overflow-wrap: anywhere;
            }
        }
    }

    .students-list {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(100%, 420px), 1fr));
        gap: 12px;
    }

    .student-card {
        display: flex;
        align-items: center;
        gap: 14px;
        padding: 14px 16px;
        background: var(--bg-page);
        border: 1px solid var(--border-default);
        border-radius: 12px;

        .student-avatar {
            width: 56px;
            height: 56px;
        }

        .student-info {
            flex: 1;
            min-width: 0;
            align-self: stretch;
            display: flex;
            flex-direction: column;
            gap: 6px;
        }

        .student-head {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 6px 10px;
            flex-wrap: wrap;

            .student-name {
                font-size: 13px;
                font-weight: 700;
                line-height: 1.3;
                color: var(--text-primary);
            }

            .student-registration {
                flex-shrink: 0;
                padding: 2px 8px;
                font-size: 11px;
                font-weight: 600;
                font-variant-numeric: tabular-nums;
                color: var(--color-link);
                background: var(--color-navy-50);
                border: 1px solid var(--color-navy-200);
                border-radius: 999px;
            }
        }

        .student-course {
            font-size: 12px;
            color: var(--text-muted);
        }

        .student-email {
            margin-top: auto;
            padding-top: 8px;
            border-top: 1px solid var(--color-gray-200);
            font-size: 12px;
            color: var(--text-secondary);
            overflow-wrap: anywhere;
        }
    }
}
</style>