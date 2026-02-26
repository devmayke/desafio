<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const name = ref('');
const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');
const isRegisterMode = ref(false);

const isPasswordValid = computed(() => password.value.length >= 8);

const passwordRules = [
  (v: string) => !!v || 'A senha é obrigatória',
  (v: string) => (v && v.length >= 8) || 'A senha deve ter no mínimo 8 caracteres',
];

const handleSubmit = async () => {
  if (isRegisterMode.value && !isPasswordValid.value) {
    errorMessage.value = 'A senha deve ter no mínimo 8 caracteres';
    return;
  }

  loading.value = true;
  errorMessage.value = '';
  try {
    let success = false;
    if (isRegisterMode.value) {
      success = await authStore.register(name.value, email.value, password.value);
    } else {
      success = await authStore.login(email.value, password.value);
    }

    if (success) {
      router.push('/inicial');
    }
  } catch (error: any) {
    errorMessage.value = error.response?.data?.error || 'Erro ao processar solicitação';
  } finally {
    loading.value = false;
  }
};

const toggleMode = () => {
  isRegisterMode.value = !isRegisterMode.value;
  errorMessage.value = '';
};
</script>

<template>
  <v-container class="fill-height login-view" fluid>
    <v-row align="center" justify="center" class="ma-0 fill-height">
      <v-col cols="12" sm="8" md="4" lg="3">
        <v-card class="elevation-24 rounded-xl overflow-hidden auth-card">
          <v-toolbar color="primary" class="px-4">
            <v-icon icon="mdi-account-circle" class="mr-2"></v-icon>
            <v-toolbar-title class="font-weight-bold">
              {{ isRegisterMode ? 'Criar Conta' : 'Acessar Sistema' }}
            </v-toolbar-title>
          </v-toolbar>
          
          <v-card-text class="pa-8">
            <v-form @submit.prevent="handleSubmit">
              <v-expand-transition>
                <v-text-field
                  v-if="isRegisterMode"
                  label="Nome Completo"
                  v-model="name"
                  prepend-inner-icon="mdi-badge-account"
                  variant="outlined"
                  class="mb-2"
                  required
                ></v-text-field>
              </v-expand-transition>

              <v-text-field
                label="E-mail"
                v-model="email"
                prepend-inner-icon="mdi-email-outline"
                type="email"
                variant="outlined"
                class="mb-2"
                required
              ></v-text-field>

              <v-text-field
                label="Senha"
                v-model="password"
                prepend-inner-icon="mdi-lock-outline"
                type="password"
                variant="outlined"
                class="mb-2"
                :persistent-hint="isRegisterMode"
                :hint="isRegisterMode ? 'Mínimo de 8 caracteres' : ''"
                :rules="isRegisterMode ? passwordRules : []"
                required
              ></v-text-field>

              <v-alert
                v-if="errorMessage"
                type="error"
                variant="tonal"
                class="mb-6 rounded-lg text-caption"
                density="compact"
              >
                {{ errorMessage }}
              </v-alert>

              <v-btn
                type="submit"
                color="primary"
                size="x-large"
                block
                class="mb-4 font-weight-bold rounded-lg"
                :loading="loading"
                elevation="4"
              >
                {{ isRegisterMode ? 'Registrar' : 'Entrar' }}
              </v-btn>

              <div class="text-center mt-4">
                <span class="text-body-2 text-grey-darken-1">
                  {{ isRegisterMode ? 'Já tem uma conta?' : 'Não tem uma conta?' }}
                </span>
                <v-btn
                  variant="text"
                  color="primary"
                  class="px-2 font-weight-bold"
                  @click="toggleMode"
                >
                  {{ isRegisterMode ? 'Fazer Login' : 'Cadastre-se' }}
                </v-btn>
              </div>
            </v-form>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<style scoped>
.login-view {
  /* Semi-transparent overlay if color is very bright */
  background: rgba(0,0,0,0.05);
}

.auth-card {
  transition: all 0.3s ease;
}

.auth-card:hover {
  transform: translateY(-5px);
}
</style>
