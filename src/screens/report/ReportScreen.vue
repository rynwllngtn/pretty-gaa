<script setup lang="ts">
import type { Component } from 'vue';
import { detectReportPage, ReportPages } from '@/core/detector.ts';
import { getOriginalDom } from '@/core/dom.parser.ts';
import ReportHeader from './components/ReportHeader.vue';
import ReportAllGrades from './views/ReportAllGrades.vue';
import ReportCourseGrades from './views/ReportCourseGrades.vue';
import ReportEnrollment from './views/ReportEnrollment.vue';

const reportPage: { [key: string]: Component } = {
    [ReportPages.courseGrades]: ReportCourseGrades,
    [ReportPages.allGrades]: ReportAllGrades,
    [ReportPages.enrollment]: ReportEnrollment,
};

const currentView = reportPage[detectReportPage(getOriginalDom())] ?? null;
</script>

<template>
    <div class="report-layout">
        <ReportHeader/>
        <main class="report-scroll">
            <component :is="currentView"/>
            <footer class="report-footer">
                SIGAA • STI UFCG • (83) 2101-1358 • © 2006–2026 UFRN • v4.20.11-ufcg
            </footer>
        </main>
    </div>
</template>

<style scoped>
.report-layout {
    inset: 0;
    position: fixed;
    display: flex;
    flex-direction: column;
    overflow: hidden;
    background-color: var(--bg-subtle);
    background-image:
        radial-gradient(ellipse 65% 65% at 50% 48%, var(--bg-subtle) 40%, oklch(from var(--bg-subtle) l c h / 0) 85%),
        radial-gradient(oklch(from var(--color-gray-400) l c h / 0.3) 1px, transparent 1px),
        radial-gradient(oklch(from var(--color-gray-400) l c h / 0.3) 1px, transparent 1px);
    background-position: 0 0, 0 0, 6px 6px;
    background-size: 100% 100%, 12px 12px, 12px 12px;

    @media print {
        position: static;
        overflow: visible;
        background: var(--bg-page);
    }
}

.report-scroll {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow-y: auto;
    scrollbar-gutter: stable;
    scrollbar-width: thin;
    scrollbar-color: var(--color-gray-300) transparent;

    &::-webkit-scrollbar {
        width: 6px;
    }

    &::-webkit-scrollbar-track {
        background: transparent;
    }

    &::-webkit-scrollbar-thumb {
        background: var(--color-gray-300);
        border-radius: 999px;
    }

    @media print {
        overflow: visible;
        scrollbar-gutter: auto;
    }

    .report-footer {
        margin-top: auto;
        padding: 0 32px 20px;
        text-align: center;
        font-size: 12px;
        color: var(--text-muted);

        @media (max-width: 768px) {
            padding: 0 20px 20px;
        }
    }
}
</style>