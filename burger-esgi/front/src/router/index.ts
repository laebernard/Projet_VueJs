import { createRouter, createWebHistory } from 'vue-router'

import ListBurgerPage from '@/views/ListeBurger.vue'
import PanierPage from '@/views/Panier.vue'
import CommandePage from '@/views/Commande.vue'
import HomePage from '@/views/HomePage.vue'
import ConfirmationPage from '@/views/Confirmation.vue'
import InscriptionPage from '@/views/Inscription.vue'
import ConnexionnPage from '@/views/Connexion.vue'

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
    path: '/commande',
    name: 'commande',
    component: CommandePage,
  },
  {
    path: '/confirmation',
    name: 'confirmation',
    component: ConfirmationPage,
  },
  {
    path: '/inscription',
    name: 'inscription',
    component: InscriptionPage,
  },
  {
    path: '/connexion',
    name: 'connexion',
    component: ConnexionnPage,
  },

]

export default createRouter({
    history: createWebHistory(),
    routes,
})