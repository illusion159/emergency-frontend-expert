import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import ExpertLayout from '@/layouts/ExpertLayout.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/pages/Login.vue'),
      meta: { public: true },
    },
    {
      path: '/',
      component: ExpertLayout,
      redirect: '/dashboard',
      children: [
        { path: 'dashboard', name: 'dashboard', component: () => import('@/pages/Dashboard.vue'), meta: { title: '工作台' } },
        { path: 'onboarding', name: 'onboarding', component: () => import('@/pages/onboarding/Qualification.vue'), meta: { title: '专家入驻' } },
        { path: 'tasks', name: 'tasks', component: () => import('@/pages/tasks/TaskQueue.vue'), meta: { title: '任务接单' } },
        { path: 'review', name: 'review', component: () => import('@/pages/review/ReviewEdit.vue'), meta: { title: '审核与修正' } },
        { path: 'sign', name: 'sign', component: () => import('@/pages/sign/SignConfirm.vue'), meta: { title: '签字确认' } },
        { path: 'settlement', name: 'settlement', component: () => import('@/pages/settlement/Settlement.vue'), meta: { title: '抽成结算' } },
        { path: 'feedback', name: 'feedback', component: () => import('@/pages/feedback/Feedback.vue'), meta: { title: '反馈处理' } },
      ],
    },
  ],
})

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (!to.meta.public && !auth.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.name === 'login' && auth.isAuthenticated) {
    return { name: 'dashboard' }
  }
  return true
})

export default router
