// src/router/index.js
import { createRouter, createWebHistory } from 'vue-router'
import Login from '../pages/Auth/Login.vue'
import Dashboard from '../pages/Dashboard.vue'
import Accounting from '../pages/Accounting.vue'
import Membership from '../pages/Membership/index.vue'
import Pinjaman from '../pages/Membership/Pinjaman.vue'



const routes = [
  { path: '/login', component: Login },
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/accounting', component: Accounting, meta: { requiresAuth: true } },
  { path: '/membership', component: Membership, meta: { requiresAuth: true } },
  //{ path: '/', redirect: '/login' },
  { path: '/membership', component: Membership, meta: { requiresAuth: true } },
  { path: '/membership/pinjaman', component: Pinjaman, meta: { requiresAuth: true } },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// Navigation Guard
// router.beforeEach((to, from, next) => {
//   const isAuthenticated = !!localStorage.getItem('srt')
//   if (to.meta.requiresAuth && !isAuthenticated) {
//     next('/login')
//   } else if (to.path === '/login' && isAuthenticated) {
//     next('/dashboard')
//   } else {
//     next()
//   }
// })
export default router