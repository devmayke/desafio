<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import DynamicEmoji from '../components/DynamicEmoji.vue';
import { useUIStore } from '../stores/ui';

const router = useRouter();
const uiStore = useUIStore();
const anim = ref<'shake' | 'jump' | 'land' | null>(null);

const handleGlobalClick = async (event: MouseEvent) => {
  const target = event.target as HTMLElement;
  if (target.closest('.v-btn') || target.closest('.v-avatar')) return;
  if (anim.value) return; // Prevent double trigger

  // Phase 1: Shake start
  anim.value = 'shake';
  uiStore.setMood('mid-sad');
  
  // Granular progression (Total 1.2s to match the route push)
  setTimeout(() => uiStore.setPercentage(40), 200);
  setTimeout(() => uiStore.setPercentage(35), 400);
  setTimeout(() => uiStore.setPercentage(30), 600);
  
  // End shake and start jump
  setTimeout(() => {
    anim.value = 'jump';
    uiStore.setPercentage(20);
  }, 800);

  setTimeout(() => uiStore.setPercentage(10), 1000);
  setTimeout(() => uiStore.setPercentage(5), 1100);

  // Switch route after jump animation
  setTimeout(() => {
    uiStore.setPercentage(0);
    router.push('/triste');
  }, 1200);
};
</script>

<template>
  <v-container class="fill-height pa-0" fluid @click="handleGlobalClick" style="overflow: hidden">
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <v-col cols="12" class="text-center">
        <DynamicEmoji :expression="uiStore.mood" :animation="anim" size="300" />
      
      </v-col>
    </v-row>
  </v-container>
</template>
