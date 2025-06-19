import { createRouter, createWebHistory, type NavigationGuardNext, type RouteLocationNormalized } from 'vue-router'

import MainPage from '@/components/MainPage.vue'
import HelloWorld from '@/components/HelloWorld.vue'
import CommandePage from '@/views/Commande.vue'

import HomePage from '@/views/HomePage.vue'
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
   {
    path: '/commande',
    name: 'commande',
    component: CommandePage,
  },
    { path: '/HomePage', name: 'home', component: HomePage},

]

export default createRouter({
    history: createWebHistory(),
    routes,
})