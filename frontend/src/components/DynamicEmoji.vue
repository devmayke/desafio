<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  expression?: 'neutral' | 'happy' | 'sad' | 'mid-sad' | 'poker-face';
  size?: number | string;
  animation?: 'shake' | 'jump' | 'land' | null;
}

const props = withDefaults(defineProps<Props>(), {
  expression: 'neutral',
  size: 200,
  animation: null,
});

import { useUIStore } from '../stores/ui';
const uiStore = useUIStore();

const currentMouthPath = computed(() => {
  if (props.expression === 'poker-face') return "M 30 70 L 70 70";
  
  const p = uiStore.percentage;
  // Dynamic path calculation:
  // Sad (0%): M 30 75 Q 50 55 70 75
  // Neutral (50%): M 30 70 Q 50 70 70 70
  // Happy (100%): M 30 65 Q 50 85 70 65
  
  const y = 75 - (p / 10);
  const qy = 55 + (p * 0.3);
  
  return `M 30 ${y} Q 50 ${qy} 70 ${y}`;
});
</script>

<template>
  <div 
    class="emoji-wrapper" 
    :class="animation"
    :style="{ width: size + 'px', height: size + 'px' }"
  >
    <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" class="emoji-svg">
      <!-- Face -->
      <circle cx="50" cy="50" r="45" fill="#FFD93D" stroke="#000" stroke-width="2" />
      
      <!-- Eyes -->
      <ellipse cx="35" cy="40" rx="5" ry="5" fill="#000" class="eye eye-left" />
      <ellipse cx="65" cy="40" rx="5" ry="5" fill="#000" class="eye eye-right" />
      
      <!-- Mouth with transition -->
      <path 
        :d="currentMouthPath" 
        stroke="#000" 
        stroke-width="3" 
        fill="none" 
        stroke-linecap="round"
        class="mouth-path"
      />
    </svg>
  </div>
</template>

<style scoped>
.emoji-wrapper {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.emoji-svg {
  width: 100%;
  height: 100%;
}

.mouth-path {
  transition: d 1s ease;
}

/* Animations */
.shake {
  animation: shakeVertical 0.8s ease-in-out infinite;
}

.jump {
  animation: jumpUp 0.4s ease-out forwards;
  transform-origin: bottom;
}

.land {
  animation: landFromFall 1s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
  transform-origin: bottom;
}

@keyframes shakeVertical {
  0%, 100% { transform: translateY(0); }
  25% { transform: translateY(-10px); }
  75% { transform: translateY(10px); }
}

@keyframes jumpUp {
  0% { transform: translateY(0) scale(1); opacity: 1; }
  100% { transform: translateY(-150px) scaleY(1.2) scaleX(0.8); opacity: 0; }
}

@keyframes landFromFall {
  0% { transform: translateY(-150px) scaleY(1.2) scaleX(0.8); opacity: 0; }
  10% { transform: translateY(-150px) scaleY(1.2) scaleX(0.8); opacity: 1; }
  45% { transform: translateY(0) scaleY(0.6) scaleX(1.4); opacity: 1; }
  65% { transform: translateY(-35px) scaleY(1.2) scaleX(0.8); }
  80% { transform: translateY(0) scaleY(0.8) scaleX(1.2); }
  92% { transform: translateY(-10px) scaleY(1.1) scaleX(0.9); }
  100% { transform: translateY(0) scale(1); }
}

.eye {
  animation: blink 6s infinite;
}

.eye-left { transform-origin: 35px 40px; }
.eye-right { transform-origin: 65px 40px; }

@keyframes blink {
  0%, 94%, 98%, 100% { transform: scaleY(1); }
  96% { transform: scaleY(0.1); }
}
</style>
