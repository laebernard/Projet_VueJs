<template>
  <div class="confirmation-page">
    <div class="confirmation-message">
      <span>Merci <strong style="color:#7b6355">{{ userStore.prenom }}</strong> ! <br />Votre commande a bien été prise en compte. </span>
    </div>
    <v-btn class="home-button" text :to="{ name: 'home' }">
      Retour à l'accueil
    </v-btn>
  </div>
</template>

<script setup>
import { useUserStore } from '@/store/user'
import '@/assets/confirmation.css'
const userStore = useUserStore()
</script>
