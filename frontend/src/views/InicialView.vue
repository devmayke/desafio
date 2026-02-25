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
  
  // End shake and start jump
  setTimeout(() => {
    anim.value = 'jump';
  }, 800);

  // Switch route after jump animation (0.4s jump starts at 800ms)
  setTimeout(() => {
    router.push('/triste');
  }, 1200);
};
</script>

<template>
  <v-container class="fill-height pa-0" fluid @click="handleGlobalClick" style="overflow: hidden">
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <v-col cols="12" class="text-center">
        <h1 class="text-h4 mb-8">Bem-vindo!</h1>
        <DynamicEmoji :expression="uiStore.mood" :animation="anim" size="300" />
        <p class="mt-8 text-body-1 text-grey-darken-1">
          Estamos felizes em ver você por aqui.
        </p>
      </v-col>
    </v-row>
  </v-container>
</template>
