import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: () => import('@/views/guest/LoginView.vue'),
    },
    {
      path: '/registration',
      name: 'registration',
      component: () => import('@/views/guest/RegistrationView.vue'),
    },
    {
      path: '/Assignments',
      name: 'Assignments',
      component: () => import('@/views/guest/AssignmentsView.vue'),
    },
    {
      path: '/EducationalPlatform',
      name: 'EducationalPlatform',
      component: () => import('@/views/guest/EducationalView.vue'),
    },
    {
      path: '/chats',
      name: 'chats',
      component: () => import('@/views/guest/ChatView.vue'),
    },
    {
      path: '/communities',
      name: 'communities',
      component: () => import('@/views/guest/CommunitiesView.vue'),
    },
    {
      path: '/CreateCourse',
      name: 'CreateCourse',
      component: () => import('@/views/guest/CreateCourse.vue'),
    },
    {
      path: '/studentEnrollment',
      name: 'studentEnrollment',
      component: () => import('@/views/guest/StudentEnrollment.vue'),
    },
     {
      path: '/profile',
      name: 'profile',
      component: () => import('@/views/guest/ProfileView.vue'),
    }
  ],
})


export default router
