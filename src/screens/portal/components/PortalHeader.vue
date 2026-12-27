<script setup lang="ts">
import { getHeaderInfo } from "../portal.parser.ts";

const emit = defineEmits<{ openMenu: [] }>();
const header = getHeaderInfo();
</script>

<template>
    <header class="portal-header">
        <button type="button" class="menu-button" @click="emit('openMenu')">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M3 5h14M3 10h14M3 15h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
        </button>
        <div class="header-session">
            <span class="session-label">Semestre</span>
            <strong class="session-value"> {{ header.semester }} </strong>
        </div>
        <div class="header-user">
            <div class="user-info">
                <strong class="user-greeting">Olá, {{ header.studentName }}</strong>
                <p class="user-course"> {{ header.unit }} </p>
            </div>
            <div class="user-progress" :style="{ '--progress': header.progressPercent }">
                <img class="user-avatar" :src="header.avatarUrl" alt="Foto do usuário"/>
            </div>
        </div>
    </header>
</template>

<style scoped>
.portal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px 20px;
    padding: 20px 32px;
    background: var(--bg-page);
    border-bottom: 1px solid var(--border-default);

    @media (max-width: 768px) {
        padding: 12px 16px;
        gap: 12px;
    }

    .menu-button {
        display: none;
        flex-shrink: 0;
        width: 36px;
        height: 36px;
        align-items: center;
        justify-content: center;
        color: var(--color-primary);
        background: var(--bg-subtle);
        border: 1px solid var(--border-default);
        border-radius: 8px;
        cursor: pointer;

        &:hover {
            background: var(--color-navy-50);
            border-color: var(--border-focus);
        }

        @media (max-width: 768px) {
            display: flex;
        }
    }

    .header-session {
        display: flex;
        flex-direction: column;
        gap: 2px;

        .session-label {
            font-size: 11px;
            font-weight: 600;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--text-muted);
        }

        .session-value {
            font-size: 14px;
            font-weight: 700;
            color: var(--color-navy-900);
        }
    }

    .header-user {
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 14px;
        margin-left: auto;

        @media (max-width: 768px) {
            gap: 10px;
        }

        .user-info {
            min-width: 0;
            display: flex;
            flex-direction: column;
            gap: 2px;
            text-align: right;
        }

        .user-greeting {
            font-size: 16px;
            font-weight: 700;
            color: var(--text-primary);

            @media (max-width: 768px) {
                font-size: 13px;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
            }
        }

        .user-course {
            font-size: 12px;
            color: var(--text-muted);

            @media (max-width: 768px) {
                display: none;
            }
        }

        .user-progress {
            --progress: 0;
            flex-shrink: 0;
            padding: 3px;
            border-radius: 999px;
            background: linear-gradient(
                    to top,
                    var(--color-accent-strong) calc(var(--progress) * 1%),
                    var(--color-gray-200) 0
            );
        }

        .user-avatar {
            display: block;
            width: 44px;
            height: 44px;
            border-radius: 999px;
            border: 2px solid var(--bg-page);
            object-fit: cover;
            object-position: top;
            background: var(--color-gray-100);
        }
    }
}
</style>