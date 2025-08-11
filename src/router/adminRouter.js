import Accounting from '@/pages/Accounting.vue'
import Dashboard from '@/pages/Dashboard.vue'
import Membership from '../pages/Membership/index.vue'
import { createRouter, createWebHistory } from 'vue-router'
import PinjamanView from '@/pages/Membership/PinjamanView.vue'
import CreateSettlement from '@/pages/Membership/CreateSettlement.vue'

const adminRoutes = [
  { path: '/dashboard', component: Dashboard, meta: { requiresAuth: true } },
  { path: '/accounting', component: Accounting, meta: { requiresAuth: true } },
  { path: '/membership', component: Membership, meta: { requiresAuth: true } },
  //{ path: '/', redirect: '/login' },
  { path: '/membership', component: Membership, meta: { requiresAuth: true } },
  { path: '/membership/pinjaman', component: PinjamanView, meta: { requiresAuth: true } },
  { path: '/membership/settlement/create', component: CreateSettlement, meta: { requiresAuth: true } },



]

const adminRouter = createRouter({
  history: createWebHistory(),
  routes: adminRoutes,
})

export default adminRouter
