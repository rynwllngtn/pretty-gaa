<script setup lang="ts">
import { ref } from "vue";
import LoginMain from "./components/LoginMain.vue";
import LoginSidebar from "./components/LoginSidebar.vue";

const isMenuOpen = ref(false);
</script>

<template>
    <div class="login-layout">
        <div v-if="isMenuOpen" class="sidebar-backdrop" @click="isMenuOpen = false"/>
        <LoginSidebar :open="isMenuOpen" @close="isMenuOpen = false"/>
        <LoginMain @open-menu="isMenuOpen = true"/>
    </div>
</template>

<style scoped>
.login-layout {
    inset: 0;
    display: grid;
    grid-template-columns: clamp(310px, 30%, 410px) 1fr;
    position: fixed;
    overflow: hidden;
    background: var(--bg-page);

    @media (max-width: 768px) {
        display: flex;
        flex-direction: column;
    }
}

.sidebar-backdrop {
    display: none;

    @media (max-width: 768px) {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 40;
        background: oklch(from var(--color-navy-950) l c h / 0.45);
    }
}
</style>