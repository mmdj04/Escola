import { createRouter, createWebHistory } from 'vue-router'
import { usersStore } from '@/stores/user'
import { sessionStore } from '@/stores/session'
import { studentStore } from '@/stores/student'

const routes = [
  { path: '/', redirect: '/home' },
  {
    path: '/home',
    name: 'Home',
    component: () => import('@/pages/Home.vue'),
  },
  {
    path: '/schedule',
    name: 'Schedule',
    component: () => import('@/pages/Schedule.vue'),
  },
  {
    path: '/grades',
    name: 'Grades',
    component: () => import('@/pages/Grades.vue'),
  },
  {
    path: '/fees',
    name: 'Fees',
    component: () => import('@/pages/Fees.vue'),
  },
  {
    path: '/attendance',
    name: 'Attendance',
    component: () => import('@/pages/Attendance.vue'),
  },
  {
    path: '/leaves',
    name: 'Leaves',
    component: () => import('@/pages/Leaves.vue'),
  },
  {
    path: '/diary',
    name: 'SchoolDiary',
    component: () => import('@/pages/SchoolDiary.vue'),
  },
  {
    path: '/:catchAll(.*)',
    redirect: '/home',
  },
]

let router = createRouter({
  history: createWebHistory('/'),
  routes,
})

router.beforeEach(async (to, from) => {
  const { user } = usersStore()
  const { student } = studentStore()

  // In standalone mode, auto-load user and student data
  if (user.data.length === 0) {
    await user.reload()
  }
  await student.reload()
})

export default router
