<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';

const authStore = useAuthStore();
const router = useRouter();

const games = ref([]);
const loading = ref(true);
const error = ref('');

const fetchGames = async () => {
  if (!authStore.token) {
    router.push('/login');
    return;
  }

  loading.value = true;
  error.value = '';
  try {
    const response = await fetch(`http://localhost:8000/games?userId=${authStore.user.id}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authStore.token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      error.value = data.error || 'Erreur lors du chargement de l’historique.';
      loading.value = false;
      return;
    }

    games.value = data;
    loading.value = false;
  } catch (err) {
    error.value = 'Erreur lors du chargement de l’historique.';
    console.error(err);
    loading.value = false;
  }
};

onMounted(() => {
  fetchGames();
});
</script>

<template>
  <div class="history-container">
    <h1>Historique des parties</h1>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="loading">Chargement de l’historique...</p>

    <ul v-if="!loading && games.length">
      <li v-for="game in games" :key="game.id" class="game-item">
        <p><strong>Quiz ID :</strong> {{ game.id }}</p>
        <p><strong>Date :</strong> {{ new Date(game.date_played).toLocaleString() }}</p>
        <p><strong>Score :</strong> {{ game.score }}/{{ game.total }}</p>
      </li>
    </ul>

    <p v-if="!loading && games.length === 0">Aucune partie jouée pour l'instant.</p>
    <router-link to="/quizzes">rejouer ?</router-link>  </div>
</template>

<style scoped>
.history-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 20px;
}
h1 { text-align: center; margin-bottom: 20px; }
ul { list-style: none; padding: 0; }
.game-item {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 10px;
}
.error {
  color: red;
  text-align: center;
  margin-bottom: 15px;
}
</style>
