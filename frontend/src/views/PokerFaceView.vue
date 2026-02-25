<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import DynamicEmoji from '../components/DynamicEmoji.vue';
import { useUIStore } from '../stores/ui';

const uiStore = useUIStore();
const joke = ref('');
const showModal = ref(false);
const loading = ref(false);

const fetchJoke = async () => {
  loading.value = true;
  try {
    const response = await axios.get('http://localhost:3000/api/poker-face');
    joke.value = response.data.joke;
    showModal.value = true;
  } catch (error) {
    console.error('Error fetching joke:', error);
    joke.value = 'Houve um erro ao buscar a piada... mas a cara continua de poker face.';
    showModal.value = true;
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  uiStore.setMood('neutral');
  fetchJoke();
});
</script>

<template>
  <v-container class="fill-height pa-0" fluid style="background-color: #333333">
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <v-col cols="12" class="text-center">
        <h1 class="text-h4 mb-8" style="color: white">Poker Face</h1>
        <DynamicEmoji expression="poker-face" size="300" />
        
        <v-btn
          class="mt-8"
          color="secondary"
          :loading="loading"
          @click="fetchJoke"
        >
          Outra Piada
        </v-btn>
      </v-col>
    </v-row>

    <!-- Joke Modal -->
    <v-dialog v-model="showModal" max-width="500px">
      <v-card class="pa-4 text-center">
        <v-card-title class="text-h5 justify-center">
          Piada do Dia (ou do momento)
        </v-card-title>
        <v-card-text class="text-body-1 py-4">
          {{ joke }}
        </v-card-text>
        <v-card-actions class="justify-center">
          <v-btn color="primary" @click="showModal = false">Entendi</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<style scoped>
/* Ensure the background stays dark as requested */
.fill-height {
  transition: background-color 0.5s ease;
}
</style>
