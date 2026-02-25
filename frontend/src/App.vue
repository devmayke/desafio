<script setup lang="ts">
import { computed } from 'vue';
import AppHeader from './components/AppHeader.vue';
import { useAuthStore } from './stores/auth';
import { useUIStore } from './stores/ui';

const authStore = useAuthStore();
const uiStore = useUIStore();

const bgColor = computed(() => {
  if (uiStore.mood === 'neutral') return '#ffffff';
  if (uiStore.mood === 'mid-sad') return '#888888';
  if (uiStore.mood === 'sad') return '#333333';
  return '#ffffff';
});
</script>

<template>
  <v-app :style="{ backgroundColor: bgColor, transition: 'background-color 1s ease' }">
    <AppHeader v-if="authStore.isAuthenticated" />
    <v-main>
      <router-view></router-view>
    </v-main>
  </v-app>
</template>

<style>
/* Global styles if needed */
</style>
