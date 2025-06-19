<template>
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
        :prix="card.prix"
        @open="openDescription(card)"
        @add="addToCart(card)"
      />

      </v-col>
    </v-row>
  </v-container>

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
      <v-btn color="green" @click="addSelectedToCart">Ajouter au panier</v-btn>
      <v-btn color="red" @click="addDialog = false">Fermer</v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import Card from '@/components/Card.vue'
import { useCartStore } from '@/store/cart'

const cartStore = useCartStore()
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

function addToCart(card) {
  cartStore.addToCart({
    titre: card.titre,
    description: card.description,
    prix: parseFloat(card.prix),
    imageSrc: card.imageSrc
  })
}

function addSelectedToCart() {
  if (selectedCard.value) {
    addToCart(selectedCard.value)
    addDialog.value = false
  }
}


</script>
