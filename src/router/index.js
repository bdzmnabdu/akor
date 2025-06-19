import { createRouter, createWebHistory } from 'vue-router'

import Splash from '@/pages/Splash.vue'
import Login from '@/pages/Auth/Login.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'Splash',
      component: Splash,
    },
    {
      path: '/login',
      name: 'Login',
      component: Login,
    },
  ],
})

export default router
