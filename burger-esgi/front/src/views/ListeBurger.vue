<template>
<<<<<<< Updated upstream:burger-esgi/src/views/ListeBurger.vue
  <v-container fluid>
    <v-row>
      <v-col
        v-for="(card, index) in cards"
        :key="index"
        cols="12"
        sm="6"
        md="4"
      >
        <Card
          :image-src="card.imageSrc"
          :title="card.titre"
          :subtitle="card.description"
          @open="openDescription(card)"
        />
      </v-col>
    </v-row>
  </v-container>
=======
<v-container fluid>
  <v-row>
    <v-col
      v-for="card in cards"
      :key="card.id"
      cols="12"
      sm="6"
      md="4"
    >
      <Card
        :image-src="card.imageSrc"
        :title="card.titre"
        :subtitle="card.description"
        :prix="card.prix "
        @open="openDescription(card)"
      />
    </v-col>
  </v-row>
</v-container>

>>>>>>> Stashed changes:burger-esgi/front/src/views/ListeBurger.vue

<v-dialog v-model="addDialog" max-width="400">
  <v-card class="dialog-card">
    <v-card-title class="dialog-title">
      {{ selectedCard?.titre || 'Détails' }}
    </v-card-title>

    <v-card-text class="dialog-text">
      <v-img
        v-if="selectedCard?.imageSrc"
        :src="selectedCard.imageSrc"
        height="200"
        cover
        class="dialog-image"
      ></v-img>
      <p>{{ selectedCard?.description }}</p>
      <p><strong>{{ selectedCard?.prix }} €</strong></p>

      <v-number-input control-variant="split"></v-number-input>
    </v-card-text>

    <v-card-actions class="dialog-actions">
      <v-btn class="dialog-btn add" @click="addToCart">Ajouter au panier</v-btn>
      <v-btn class="dialog-btn close" @click="addDialog = false">Fermer</v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>

<<<<<<< Updated upstream:burger-esgi/src/views/ListeBurger.vue
      <v-card-actions>
        <v-spacer></v-spacer>
        <v-btn color="green" @click="addDialog = false">Ajouter au panier</v-btn>

        <v-btn color="red" @click="addDialog = false">Fermer</v-btn>
      </v-card-actions>
    </v-card>
  </v-dialog>
=======
>>>>>>> Stashed changes:burger-esgi/front/src/views/ListeBurger.vue
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Card from '@/components/Card.vue'
<<<<<<< Updated upstream:burger-esgi/src/views/ListeBurger.vue
import img1 from '@/assets/ListeBurger.jpg'
import img2 from '@/assets/ListeBurger2.jpg'

=======
import { useCartStore } from '@/store/cart'

const cartStore = useCartStore()
>>>>>>> Stashed changes:burger-esgi/front/src/views/ListeBurger.vue
const addDialog = ref(false)
const selectedCard = ref(null)
const cards = ref([])

async function loadBurgers() {
  try {
    const res = await fetch('http://localhost:3000/burgers')
    cards.value = await res.json()
  } catch (err) {
    console.error('Erreur lors du chargement des burgers :', err)
  }
}

onMounted(() => {
  loadBurgers()
})

function openDescription(card) {
  selectedCard.value = card
  addDialog.value = true
}
<<<<<<< Updated upstream:burger-esgi/src/views/ListeBurger.vue
=======

function addToCart() {
  if (selectedCard.value) {
    cartStore.addToCart({
      titre: selectedCard.value.titre,
      description: selectedCard.value.description,
      prix: parseFloat(selectedCard.value.prix),
      imageSrc: selectedCard.value.imageSrc
    })
  }
  addDialog.value = false
}
>>>>>>> Stashed changes:burger-esgi/front/src/views/ListeBurger.vue
</script>
