import { createRouter, createWebHistory } from 'vue-router'

import MainPage from '@/components/MainPage.vue'
import ListBurgerPage from '@/views/ListeBurger.vue'
import PanierPage from '@/views/Panier.vue'

const routes = [
{
    path: '/',
    name: 'home',
    component: MainPage,
  },
  {
    path: '/liste-bugers',
    name: 'burgers',
    component: ListBurgerPage,
  },
  {
    path: '/panier',
    name: 'panier',
    component: PanierPage,
  },

]

export default createRouter({
    history: createWebHistory(),
    routes,
})