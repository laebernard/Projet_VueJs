import { createRouter, createWebHistory, type NavigationGuardNext, type RouteLocationNormalized } from 'vue-router'

import MainPage from '@/components/MainPage.vue'
import HelloWorld from '@/components/HelloWorld.vue'

const routes = [
{
    path: '/',
    name: 'home',
    component: MainPage,
  },
  {
    path: '/hello',
    name: 'hello',
    component: HelloWorld,
  },

]

export default createRouter({
    history: createWebHistory(),
    routes,
})