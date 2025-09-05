
<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const username = ref('');
const password = ref('');
const error = ref('');
const router = useRouter();
const authStore = useAuthStore();

const handleRegister = async () => {
  error.value = '';
  try {
    const response = await fetch('http://localhost:8000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: username.value, password: password.value })
    });

    const data = await response.json();

    if (!response.ok) {
      error.value = data.error || 'Erreur lors de l\'inscription.';
      return;
    }

    authStore.setUser(data.user);
    authStore.setToken(data.token);

    router.push('/quizzes');
  } catch (err) {
    error.value = 'Erreur lors de l\'inscription.';
    console.error(err);
  }
};
</script>

<template>
  <div class="register-container">
    <h1>Créer un compte</h1>
    <form @submit.prevent="handleRegister">
      <div>
        <label for="username">Username :</label>
        <input id="username" v-model="username" type="text" required />
      </div>

      <div>
        <label for="password">Password :</label>
        <input id="password" v-model="password" type="password" required />
      </div>

      <button type="submit">S'inscrire</button>
    </form>

    <p v-if="error" class="error">{{ error }}</p>
    <p>
      Déjà inscrit ? <router-link to="/login">Se connecter</router-link>
    </p>
  </div>
</template>

<style scoped>
.register-container {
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
