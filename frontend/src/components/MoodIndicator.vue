<script setup lang="ts">
import { computed } from 'vue';
import { useUIStore } from '../stores/ui';

const uiStore = useUIStore();

// Map 0-100 to 0-100% position
const indicatorPosition = computed(() => uiStore.percentage);

const indicatorColor = computed(() => {
  const p = uiStore.percentage;
  if (p <= 50) {
    const ratio = p / 50;
    const r = Math.round(255 + (76 - 255) * ratio);
    const g = Math.round(68 + (175 - 68) * ratio);
    const b = Math.round(68 + (80 - 68) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  } else {
    const ratio = (p - 50) / 50;
    const r = Math.round(76 + (255 - 76) * ratio);
    const g = Math.round(175 + (217 - 175) * ratio);
    const b = Math.round(80 + (61 - 80) * ratio);
    return `rgb(${r}, ${g}, ${b})`;
  }
});
</script>

<template>
  <div class="mood-indicator-container">
    <div class="labels">
      <v-icon icon="mdi-emoticon-cry-outline" size="small" color="white"></v-icon>
      <v-icon icon="mdi-emoticon-neutral-outline" size="small" color="white"></v-icon>
      <v-icon icon="mdi-emoticon-excited-outline" size="small" color="white"></v-icon>
    </div>
    <div class="track">
      <div 
        class="indicator" 
        :style="{ left: indicatorPosition + '%', backgroundColor: indicatorColor }"
      >
        <div class="glow" :style="{ background: `radial-gradient(circle, ${indicatorColor} 0%, transparent 70%)` }"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.mood-indicator-container {
  width: 250px;
  padding: 12px 16px;
  background: rgba(0, 0, 0, 0.25);
  border-radius: 24px;
  backdrop-filter: blur(8px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.labels {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  opacity: 0.8;
}

.track {
  height: 4px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 2px;
  position: relative;
  margin: 0 8px;
}

.indicator {
  position: absolute;
  top: 50%;
  width: 14px;
  height: 14px;
  background: #FFD93D;
  border: 2px solid #fff;
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: left 0.8s cubic-bezier(0.34, 1.56, 0.64, 1);
  z-index: 2;
}

.glow {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 24px;
  height: 24px;
  background: radial-gradient(circle, rgba(255, 217, 61, 0.4) 0%, transparent 70%);
  transform: translate(-50%, -50%);
  pointer-events: none;
}
</style>
