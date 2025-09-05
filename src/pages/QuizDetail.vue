<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '../stores/auth';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();

const quiz = ref(null);
const selectedAnswers = ref({});
const error = ref('');
const loading = ref(true);
const submitting = ref(false);

const fetchQuiz = async () => {
  loading.value = true;
  error.value = '';
  try {
    const response = await fetch(`http://localhost:8000/quizzes/${route.params.id}`, {
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authStore.token}`
      }
    });

    const data = await response.json();

    if (!response.ok) {
      error.value = data.error || 'Erreur lors du chargement du quiz.';
      loading.value = false;
      return;
    }

    quiz.value = data;

    selectedAnswers.value = {};
    quiz.value.questions.forEach(q => {
      selectedAnswers.value[q.id.toString()] = null;
    });

    loading.value = false;
  } catch (err) {
    error.value = 'Erreur lors du chargement du quiz.';
    console.error(err);
    loading.value = false;
  }
};

const submitQuiz = async () => {
  if (!quiz.value || !quiz.value.id) {
    error.value = 'Quiz non chargé correctement.';
    return;
  }

  if (!authStore.user || !authStore.user.id) {
    error.value = 'Utilisateur non connecté.';
    router.push('/login');
    return;
  }

  const unanswered = Object.entries(selectedAnswers.value)
    .filter(([_, answer]) => !answer);
  if (unanswered.length > 0) {
    error.value = 'Veuillez répondre à toutes les questions.';
    return;
  }

  submitting.value = true;
  error.value = '';

  try {
    const answersArray = Object.entries(selectedAnswers.value).map(([questionId, answer]) => ({
      questionId: Number(questionId),
      answer
    }));

    const payload = {
      quizId: Number(quiz.value.id),
      userId: Number(authStore.user.id),
      answers: answersArray
    };

    console.log('Payload envoyé:', payload);

    const response = await fetch('http://localhost:8000/games', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${authStore.token}`
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      error.value = data.error || 'Erreur lors de l\'envoi des réponses.';
      submitting.value = false;
      return;
    }

    router.push('/history');
  } catch (err) {
    error.value = 'Erreur lors de l\'envoi des réponses.';
    console.error(err);
    submitting.value = false;
  }
};

onMounted(() => {
  fetchQuiz();
});
</script>

<template>
  <div class="quiz-detail-container">
    <h1 v-if="quiz">{{ quiz.title }}</h1>
    <p v-if="quiz">{{ quiz.description }}</p>

    <p v-if="error" class="error">{{ error }}</p>
    <p v-if="loading">Chargement du quiz...</p>

    <form v-if="quiz && !loading" @submit.prevent="submitQuiz">
      <div v-for="question in quiz.questions" :key="question.id" class="question">
        <p>{{ question.question }}</p>
        <div v-for="choice in question.choices" :key="choice" class="option">
          <label>
            <input
              type="radio"
              :name="`question-${question.id}`"
              :value="choice"
              v-model="selectedAnswers[String(question.id)]"
              required
            />
            {{ choice }}
          </label>
        </div>
      </div>

      <button type="submit" :disabled="submitting">
        {{ submitting ? 'Envoi...' : 'Valider le quiz' }}
      </button>
    </form>
  </div>
</template>

<style scoped>
.quiz-detail-container {
  max-width: 800px;
  margin: 50px auto;
  padding: 20px;
}
h1 { text-align: center; margin-bottom: 10px; }
p { margin-bottom: 10px; }
.question {
  border: 1px solid #ccc;
  padding: 15px;
  margin-bottom: 15px;
  border-radius: 10px;
}
.option { margin-top: 5px; }
button {
  width: 100%;
  padding: 10px;
  background-color: #2d65b0;
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}
button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}
button:hover:not(:disabled) {
  background-color: #244c8a;
}
.error {
  color: red;
  text-align: center;
  margin-bottom: 15px;
}
</style>
