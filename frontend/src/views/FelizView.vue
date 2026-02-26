<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import DynamicEmoji from '../components/DynamicEmoji.vue';
import { useUIStore } from '../stores/ui';

const uiStore = useUIStore();
const router = useRouter();

onMounted(() => {
  // Ensure we are at 100% and mood is happy
  uiStore.setPercentage(100);
  uiStore.setMood('happy');

  // Auto-cycle back to /inicial after 3 seconds
  setTimeout(() => {
    uiStore.reset();
    router.push('/inicial');
  }, 3500);
});
</script>

<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <v-col cols="12" class="text-center">
        <v-fade-transition>
          <div>
            <h1 class="text-h2 mb-4 font-weight-black" style="color: #333">100% FELIZ!</h1>
            <p class="text-h5 mb-8 text-grey-darken-3">Ahhh, que alívio!</p>
            
            <DynamicEmoji size="450" />
          </div>
        </v-fade-transition>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.fill-height {
  transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
}
</style>
