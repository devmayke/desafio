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

// Mouth paths for different expressions
const mouthPaths = {
  neutral: "M 30 70 Q 50 70 70 70",
  happy: "M 30 65 Q 50 85 70 65",
  'mid-sad': "M 30 72 Q 50 63 70 72",
  sad: "M 30 75 Q 50 55 70 75",
  'poker-face': "M 30 70 L 70 70",
};

const currentMouthPath = computed(() => mouthPaths[props.expression]);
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
      <circle cx="35" cy="40" r="5" fill="#000" />
      <circle cx="65" cy="40" r="5" fill="#000" />
      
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
</style>
