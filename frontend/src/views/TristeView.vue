<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import DynamicEmoji from '../components/DynamicEmoji.vue';
import { useUIStore } from '../stores/ui';

const uiStore = useUIStore();
const router = useRouter();
const anim = ref<'shake' | 'jump' | 'land' | null>('land');

const handleGlobalClick = () => {
    router.push('/poker-face');
};

onMounted(() => {
  // Ensure mood is set to sad and triggers background finish
  uiStore.setMood('sad');
  uiStore.setPercentage(0);
});
</script>

<template>
  <v-container class="fill-height pa-0" fluid style="overflow: hidden" @click="handleGlobalClick">
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <v-col cols="12" class="text-center">
        <h1 class="text-h4 mb-8" style="color: white">Ah...fiquei triste</h1>
        <DynamicEmoji :expression="uiStore.mood" :animation="anim" size="300" />
      </v-col>
    </v-row>
  </v-container>
</template>
