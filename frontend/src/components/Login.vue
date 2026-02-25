<script setup lang="ts">
import { ref } from 'vue';
import axios from 'axios';

const email = ref('');
const password = ref('');
const message = ref('');
const token = ref('');

const login = async () => {
  try {
    const response = await axios.post('http://localhost:3000/api/login', {
      email: email.value,
      password: password.value,
    });
    
    token.value = response.data.token;
    message.value = 'Login realizado com sucesso!';
    // Armazenar token se necessário
    localStorage.setItem('token', token.value);
  } catch (error: any) {
    message.value = 'Erro ao realizar login: ' + (error.response?.data?.error || error.message);
  }
};
</script>

<template>
  <div class="login-container">
    <h2>Login</h2>
    <form @submit.prevent="login">
      <div>
        <label>Email:</label>
        <input v-model="email" type="email" required />
      </div>
      <div>
        <label>Senha:</label>
        <input v-model="password" type="password" required />
      </div>
      <button type="submit">Entrar</button>
    </form>
    <p v-if="message">{{ message }}</p>
    <div v-if="token">
      <p>Token: <small>{{ token }}</small></p>
    </div>
  </div>
</template>

<style scoped>
.login-container {
  max-width: 300px;
  margin: 20px auto;
  border: 1px solid #ccc;
  padding: 20px;
}
</style>
