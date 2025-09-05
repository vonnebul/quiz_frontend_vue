
<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';

const quizzes = ref([]);
const error = ref('');
const loading = ref(true);

const authStore = useAuthStore();

const fetchQuizzes = async () => {
  loading.value = true;
  error.value = '';
  try {
    const response = await fetch('http://localhost:8000/quizzes', {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authStore.token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      error.value = data.error || 'Erreur lors du chargement des quizzes.';
      loading.value = false;
      return;
    }

    quizzes.value = data;
    loading.value = false;
  } catch (err) {
    error.value = 'Erreur lors du chargement des quizzes.';
    console.error(err);
    loading.value = false;
  }
};

onMounted(() => {
  fetchQuizzes();
});
</script>

<template>
  <div class="quiz-list-container">
    <h1>Liste des quizzes</h1>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="loading">Chargement des quizzes...</p>

    <ul v-if="!loading">
      <li v-for="quiz in quizzes" :key="quiz.id" class="quiz-item">
        <router-link :to="`/quizzes/${quiz.id}`">{{ quiz.title }}</router-link>
        <p>{{ quiz.description }}</p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.quiz-list-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 20px;
}
h1 {
  text-align: center;
  margin-bottom: 20px;
}
ul {
  list-style: none;
  padding: 0;
}
.quiz-item {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 10px;
}
.quiz-item p {
  margin: 5px 0 0 0;
}
.quiz-item a {
  font-weight: bold;
  color: #2d65b0;
  text-decoration: none;
}
.quiz-item a:hover {
  text-decoration: underline;
}
.error {
  color: red;
  text-align: center;
  margin-bottom: 15px;
}
</style>
