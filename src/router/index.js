import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('../views/Dashboard.vue')
    },
    {
      path: '/markets',
      name: 'markets',
      component: () => import('../views/Markets.vue')
    },
    {
      path: '/trending',
      name: 'trending',
      component: () => import('../views/Trending.vue')
    }
  ]
})

export default router
