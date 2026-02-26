<script setup lang="ts">
import { ref, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import axios from 'axios';
import DynamicEmoji from '../components/DynamicEmoji.vue';
import { useUIStore } from '../stores/ui';

const uiStore = useUIStore();
const router = useRouter();
const joke = ref('');
const showModal = ref(false);
const loading = ref(false);
const showSnackbar = ref(false);
const currentFunnyMessage = ref('');

const funnyMessages = [
  "Calma abestado! Tem que rir mais!",
  "Tenha paciência homi, tô quase lá...",
  "Não tão rápido! Meu humor ainda tá no chão.",
  "Oxente! Vai sair sem me fazer rir?",
  "Ainda não! Falta um pouco mais de alegria nessa alma.",
  "Eita! Tá com pressa é? Fica mais um pouco!",
  "Vá não... eu ainda não atingi meu potencial de riso."
];

const fetchJoke = async () => {
  loading.value = true;
  try {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
    const response = await axios.get(`${apiUrl}/poker-face`);
    // The backend returns { joke: "..." }
    joke.value = response.data.joke || response.data;
    showModal.value = true;
    
    // Increase happiness progress - smaller increments now (~10-18%)
    uiStore.increaseHappiness(Math.floor(Math.random() * 8) + 10);
  } catch (error) {
    console.error('Error fetching joke:', error);
    joke.value = 'Houve um erro ao buscar a piada... mas a cara continua de poker face.';
    showModal.value = true;
  } finally {
    loading.value = false;
  }
};

const handleCloseAttempt = () => {
  if (uiStore.percentage < 100) {
    // Pick a random funny message
    const randomIndex = Math.floor(Math.random() * funnyMessages.length);
    currentFunnyMessage.value = (funnyMessages[randomIndex] || funnyMessages[0]) as string;
    showSnackbar.value = true;
    
    // Regress in happiness for trying to leave! (-8%)
    uiStore.increaseHappiness(-8);
  } else {
    showModal.value = false;
  }
};

// Auto-navigate when reaching 100%
watch(() => uiStore.percentage, (newVal) => {
  if (newVal >= 100) {
    setTimeout(() => {
      router.push('/feliz');
    }, 1500); // Give user time to see 100%
  }
});

onMounted(() => {
  // We don't force 'poker-face' here anymore if we want the dynamic smile
  // uiStore.setMood('neutral'); 
  // Let it start from where TristeView left it (0% / sad)
  fetchJoke();
});
</script>

<template>
  <v-container class="fill-height pa-0" fluid>
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <!-- Left side: Emoji (Always visible) -->
      <v-col cols="12" md="5" class="text-center d-flex flex-column align-center slide-emoji">
        <h1 class="text-h4 mb-8" style="color: white">Me faça sorrir...</h1>
        <DynamicEmoji size="320" />
        
        <v-btn
          class="mt-12"
          color="primary"
          size="x-large"
          variant="elevated"
          :loading="loading"
          @click="fetchJoke"
          :disabled="uiStore.percentage >= 100"
          prepend-icon="mdi-chat-processing-outline"
        >
          Contar Piada
        </v-btn>
      </v-col>

      <!-- Right side: Joke Area -->
      <v-col cols="12" md="6" class="pa-4">
        <v-scale-transition>
          <v-card v-if="showModal" class="pa-8 rounded-xl elevation-24 joke-card" color="rgba(255, 255, 255, 0.95)" theme="light">
            
            
      
            
            <v-card-text class="text-h5 py-8 text-grey-darken-4 font-weight-medium" style="line-height: 1.4">
              "{{ joke }}"
            </v-card-text>

            <v-card-actions class="justify-center pt-4">
              <v-btn 
                v-if="uiStore.percentage < 100"
                variant="outlined" 
                color="primary" 
                size="large"
                @click="handleCloseAttempt"
                class="px-8"
              >
                Fechar
              </v-btn>
              <v-btn 
                v-else
                variant="elevated" 
                color="success" 
                size="x-large"
                @click="showModal = false"
                class="px-12 font-weight-bold"
                prepend-icon="mdi-check-circle"
              >
                ESTOU MUITO FELIZ!
              </v-btn>
            </v-card-actions>
          </v-card>
        </v-scale-transition>
      </v-col>
    </v-row>

    <v-snackbar
      v-model="showSnackbar"
      color="warning"
      location="top"
      :timeout="3000"
      rounded="pill"
    >
      <div class="text-center w-100 font-weight-bold text-body-1">
        {{ currentFunnyMessage || 'Ainda não! Falta um pouco mais de felicidade... 😊' }}
      </div>
    </v-snackbar>
  </v-container>
</template>

<style scoped>
.v-card {
  border: 2px solid rgba(255, 255, 255, 0.1);
}

.slide-emoji {
  animation: slideFromCenter 1.2s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
}

@keyframes slideFromCenter {
  0% { 
    opacity: 0; 
    transform: translateX(40vw); 
  }
  100% { 
    opacity: 1; 
    transform: translateX(0); 
  }
}
</style>
