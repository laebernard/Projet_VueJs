import { createRouter, createWebHistory, type NavigationGuardNext, type RouteLocationNormalized } from 'vue-router'

import ListBurgerPage from '@/views/ListeBurger.vue'
import PanierPage from '@/views/Panier.vue'
import CommandePage from '@/views/Commande.vue'
import HomePage from '@/views/HomePage.vue'
import ConfirmationPage from '@/views/Confirmation.vue'
import InscriptionPage from '@/views/Inscription.vue'
import ConnexionnPage from '@/views/Connexion.vue'
import { useUserStore } from '@/store/user'


const publicRoutes = [
  {
    path: '/inscription',
    name: 'inscription',
    component: InscriptionPage,
  },
  {
    path: '/',
    name: 'connexion',
    component: ConnexionnPage,
  },

]
const protectedRoutes = [
{
    path: '/home',
    name: 'home',
    component: HomePage,
    beforeEnter: [AuthGuard],
  },
  {
    path: '/liste-bugers',
    name: 'burgers',
    component: ListBurgerPage,
    beforeEnter: [AuthGuard],
  },
  {
    path: '/panier',
    name: 'panier',
    component: PanierPage,
    beforeEnter: [AuthGuard],
  },
  {
    path: '/commande',
    name: 'commande',
    component: CommandePage,
    beforeEnter: [AuthGuard],
  },
  {
    path: '/confirmation',
    name: 'confirmation',
    component: ConfirmationPage,
    beforeEnter: [AuthGuard],
  },

]

const routes = [
  ...publicRoutes,
  ...protectedRoutes,
]

function AuthGuard(to: RouteLocationNormalized, from: RouteLocationNormalized, next: NavigationGuardNext) {
  const userStore = useUserStore()

  if (userStore.isLoggedIn) {
    next()
  } else {
    next({ name: 'connexion' })
  }
}


export default createRouter({
    history: createWebHistory(),
    routes,
})