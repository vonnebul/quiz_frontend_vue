import { createRouter, createWebHistory } from 'vue-router';
import Login from '../pages/Login.vue';
import Register from '../pages/Register.vue';
import QuizList from '../pages/QuizList.vue';
import QuizDetail from '../pages/QuizDetail.vue';
import GameHistory from '../pages/GameHistory.vue';/*
import GameDetail from '../pages/GameDetail.vue';
import NotFound from '../pages/NotFound.vue';*/

const routes = [
  { path: '/', redirect: '/login' },
  { path: '/login', name: 'Login', component: Login },
 { path: '/register', name: 'Register', component: Register }, 
  { path: '/quizzes', name: 'QuizList', component: QuizList },
  { path: '/quizzes/:id', name: 'QuizDetail', component: QuizDetail, props: true },
  { path: '/history', name: 'GameHistory', component: GameHistory },/*
  { path: '/games/:id', name: 'GameDetail', component: GameDetail, props: true },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound }*/
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
