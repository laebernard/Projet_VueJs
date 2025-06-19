<template>
  <div class="confirmation-page">
    <div class="confirmation-message">
      <span>Merci <strong>{{ userStore.prenom }}</strong> ! <br />Votre commande a bien été prise en compte. 🎉</span>
    </div>
    <v-btn class="home-button" text :to="{ name: 'home' }">
      Retour à l'accueil
    </v-btn>
  </div>
</template>

<script setup>
import { useUserStore } from '@/store/user'
const userStore = useUserStore()
</script>

<<<<<<< HEAD
<style scoped lang="css">
=======
<style scoped lang="scss">
>>>>>>> dev
@use '@/assets/confirmation.css';
</style>
