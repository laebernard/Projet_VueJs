import { createRouter, createWebHistory } from 'vue-router'

import MainPage from '@/components/MainPage.vue'
import ListBurgerPage from '@/views/ListeBurger.vue'
import PanierPage from '@/views/Panier.vue'
import HelloWorld from '@/components/HelloWorld.vue'
import CommandePage from '@/views/Commande.vue'

import HomePage from '@/views/HomePage.vue'
const routes = [
{
    path: '/',
    name: 'home',
    component: HomePage,
  },
  {
    path: '/liste-bugers',
    name: 'burgers',
    component: ListBurgerPage,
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
  {
    path: '/panier',
    name: 'panier',
    component: PanierPage,
  },
   {
    path: '/commande',
    name: 'commande',
    component: CommandePage,
  },

]

export default createRouter({
    history: createWebHistory(),
    routes,
})