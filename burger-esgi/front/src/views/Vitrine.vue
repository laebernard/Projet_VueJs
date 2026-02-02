<script setup lang="ts">
import burgerImage from '@/assets/BurgerSlide.jpg'
import burgerHome from '@/assets/BurgerHomePage.jpeg'
import '@/assets/HomePage.css'
import { useUserStore } from '@/store/user'
import { ref, onMounted } from 'vue'
import '@/assets/vitrine.css'

const showInputModal = ref(false)
const showWelcomeModal = ref(false)
const prenom = ref('')
const userStore = useUserStore()
onMounted(() => {

  if (!userStore.hasSeenModal) {
    showInputModal.value = true
    userStore.markModalAsSeen()
  }
})

function validerPrenom() {
  userStore.setPrenom(prenom.value)
  showInputModal.value = false
  showWelcomeModal.value = true
}
</script>

<template>
  
    <!-- Slide + texte -->
    <div class="container-slide">
      <img :src="burgerImage" alt="Burger" class="slide" loading="lazy" />
      <span class="Title-slide">Heyyyy! Bienvenue dans notre univers meilleurs Burgers ! </span>
    </div>

    <h3><span class="description">Chez <strong>Burger-Esgi</strong>, nous vous proposons une sélection de burgers artisanaux,
        préparés avec des ingrédients frais, du pain moelleux et une viande savoureuse.
        Que vous soyez fan du classique cheeseburger ou curieux de tester nos recettes originales,
        il y en a pour tous les goûts !</span>
      
      <img :src="burgerHome" alt="BurgerHome" class="burgerHome" loading="lazy" />
    </h3>
     <div class="container-button-vitrine">
        <v-btn color="#7b6355"  :to="{ name: 'connexion' }">
                Se connecter
        </v-btn>
    </div>           
            <!-- <v-btn variant="tonal" block color="#7b6355" :to="{ name: 'connexion' }">
            Se connecter
            </v-btn> -->

  
</template>