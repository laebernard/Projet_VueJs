<script setup lang="ts">
import burgerImage from '@/assets/BurgerSlide.jpg'
import burgerHome from '@/assets/BurgerHomePage.jpeg'
import '@/assets/HomePage.css'
import { useUserStore } from '@/store/user'
import { ref, onMounted } from 'vue'

const showInputModal = ref(false)
const showWelcomeModal = ref(false)
const prenom = ref('')
const userStore = useUserStore()
onMounted(() => {
//   showInputModal.value = true
// })

// function validerPrenom() {
//   showInputModal.value = false
//   showWelcomeModal.value = true
// }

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
  <v-app>
    <!-- Slide + texte -->
    <div class="container-slide">
      <img :src="burgerImage" alt="Burger" class="slide" loading="lazy" />
      <span class="Title-slide">Heyyyy! Bienvenue dans notre univers meilleurs Burgers ! </span>
    </div>

    <h3><span class="description">Chez <strong>Burger Factory</strong>, nous vous proposons une sélection de burgers artisanaux,
        préparés avec des ingrédients frais, du pain moelleux et une viande savoureuse.
        Que vous soyez fan du classique cheeseburger ou curieux de tester nos recettes originales,
        il y en a pour tous les goûts !</span>
      
      <img :src="burgerHome" alt="BurgerHome" class="burgerHome" loading="lazy" />
    </h3>

 
    <v-dialog v-model="showInputModal" persistent max-width="500">
      <v-card>
        <v-card-title class="text-h6">
          Bienvenue chez Burger Factory 🍔
          <v-btn icon @click="showInputModal = false">
            <v-icon>mdi-close</v-icon>
         </v-btn>
        </v-card-title>
        <v-card-text>
          <p>Nous sommes ravis de vous accueillir !</p>
          <p>Quel est votre prénom ?</p>
          <v-text-field
            v-model="prenom"
            label="Votre prénom"
            variant="outlined"
            density="comfortable"
            required
          />
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn :disabled="!prenom" color="primary" @click="validerPrenom">Valider</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <v-dialog v-model="showWelcomeModal" max-width="500">
      <v-card>
        <v-card-title class="text-h6">
          Bonjour {{ prenom }} 👋
        </v-card-title>
        <v-card-text>
          On est super contents de te voir ici. Bonne visite sur notre site !
        </v-card-text>
        <v-card-actions>
          <v-spacer />
          <v-btn color="primary" @click="showWelcomeModal = false">Merci !</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </v-app>
</template>
