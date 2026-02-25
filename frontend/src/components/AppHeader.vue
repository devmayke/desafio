<script setup lang="ts">
import { useAuthStore } from '../stores/auth';
import { useUIStore } from '../stores/ui';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const uiStore = useUIStore();
const router = useRouter();

const handleLogout = () => {
  uiStore.reset();
  authStore.logout();
  router.push('/');
};
</script>

<template>
  <v-app-bar color="primary" density="compact">
    <v-app-bar-title>Minha App</v-app-bar-title>

    <v-spacer></v-spacer>

    <div v-if="authStore.user" class="d-flex align-center mr-4">
      <span class="text-subtitle-2 mr-3">{{ authStore.user.email }}</span>
      <v-avatar color="secondary" size="32">
        <v-icon icon="mdi-account" color="white"></v-icon>
      </v-avatar>
    </div>

    <v-btn icon="mdi-logout" @click="handleLogout" title="Sair"></v-btn>
  </v-app-bar>
</template>

<style scoped>
.v-app-bar-title {
  font-weight: bold;
}
</style>
