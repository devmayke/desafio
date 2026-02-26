<script setup lang="ts">
import { computed } from 'vue';
import AppHeader from './components/AppHeader.vue';
import MoodIndicator from './components/MoodIndicator.vue';
import { useAuthStore } from './stores/auth';
import { useUIStore } from './stores/ui';

const authStore = useAuthStore();
const uiStore = useUIStore();

const bgColor = computed(() => {
  const p = uiStore.percentage;
  
  if (p <= 50) {
    // 0% (#ff4444 / 255, 68, 68) -> 50% (#4CAF50 / 76, 175, 80)
    const ratio = p / 50;
    const r = Math.round(255 + (76 - 255) * ratio);
    const g = Math.round(68 + (175 - 68) * ratio);
    const b = Math.round(68 + (80 - 68) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  } else {
    // 50% (#4CAF50 / 76, 175, 80) -> 100% (#FFD93D / 255, 217, 61)
    const ratio = (p - 50) / 50;
    const r = Math.round(76 + (255 - 76) * ratio);
    const g = Math.round(175 + (217 - 175) * ratio);
    const b = Math.round(80 + (61 - 80) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  }
});
</script>

<template>
  <v-app :style="{ backgroundColor: bgColor, transition: 'background-color 1s ease' }">
    <AppHeader v-if="authStore.isAuthenticated" />
    
    <!-- Global Mood Indicator -->
    <div v-if="authStore.isAuthenticated" class="global-mood-bar">
      <MoodIndicator />
    </div>

    <v-main>
      <router-view v-slot="{ Component }">
        <transition name="page-fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </v-main>
  </v-app>
</template>

<style>
.global-mood-bar {
  position: fixed;
  top: 80px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  pointer-events: none;
}

/* Global Page Transitions */
.page-fade-enter-active,
.page-fade-leave-active {
  transition: opacity 0.5s ease;
}

.page-fade-enter-from,
.page-fade-leave-to {
  opacity: 0;
}
</style>
