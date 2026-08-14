import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'intro', component: () => import('../views/IntroView.vue') },
    { path: '/role-select', name: 'role-select', component: () => import('../views/RoleSelectView.vue') },
    { path: '/knowledge/:role', name: 'knowledge', component: () => import('../views/KnowledgeView.vue') },
    { path: '/quiz/:role/:module', name: 'quiz', component: () => import('../views/QuizView.vue') },
    { path: '/result', name: 'result', component: () => import('../views/ResultView.vue') },
  ],
})

export default router