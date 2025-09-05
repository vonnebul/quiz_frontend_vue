<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const username = ref('');
const password = ref('');
const error = ref('');
const router = useRouter();
const authStore = useAuthStore();

const handleLogin = async () => {
  error.value = '';
  try {
    const response = await fetch('http://localhost:8000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.value, password: password.value })
    });

    const data = await response.json();

    if (!response.ok) {
      error.value = data.error || 'Erreur lors de la connexion.';
      return;
    }

    // Stockage dans Pinia
    authStore.setUser(data.user);
    authStore.setToken(data.token);

    // Redirection vers la liste des quizzes
    router.push('/quizzes');
  } catch (err) {
    error.value = 'Erreur lors de la connexion.';
    console.error(err);
  }
};
</script>

<template>
  <div class="login-container">
    <h1>Connexion</h1>
    <form @submit.prevent="handleLogin">
      <div>
        <label for="username">Username :</label>
        <input id="username" v-model="username" type="text" required />
      </div>

      <div>
        <label for="password">Password :</label>
        <input id="password" v-model="password" type="password" required />
      </div>

      <button type="submit">Se connecter</button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>
    <p>
      Pas encore inscrit ? <router-link to="/register">Créer un compte</router-link>
    </p>
  </div>
</template>

<style scoped>
.login-container {
  max-width: 400px;
  margin: 50px auto;
  padding: 20px;
  border: 1px solid #ccc;
  border-radius: 10px;
}
h1 { text-align: center; margin-bottom: 20px; }
div { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; }
input { width: 100%; padding: 8px; box-sizing: border-box; }
button { width: 100%; padding: 10px; background-color: #2d65b0; color: white; border: none; border-radius: 5px; cursor: pointer; }
button:hover { background-color: #244c8a; }
.error { color: red; margin-top: 10px; text-align: center; }
</style>
