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
          @open="openDescription(card)"
        />
        <v-btn color="green" @click="addToCart">Ajouter au panier</v-btn>

      </v-col>
    </v-row>
  </v-container>

  <v-dialog v-model="addDialog" max-width="400">
    <v-card>
      <v-card-title class="text-h6">
        {{ selectedCard?.titre || 'Détails' }}
      </v-card-title>

      <v-card-text>
        <v-img
          v-if="selectedCard?.imageSrc"
          :src="selectedCard.imageSrc"
          height="200"
          cover
        ></v-img>
        <p>{{ selectedCard?.description }}</p>
        <p>{{ selectedCard?.prix }}</p>

        <v-number-input control-variant="split"></v-number-input>

      </v-card-text>

      <v-card-actions>
  <v-spacer></v-spacer>
  <v-btn color="green" @click="addToCart">Ajouter au panier</v-btn>
  <v-btn color="red" @click="addDialog = false">Fermer</v-btn>
</v-card-actions>

    </v-card>
  </v-dialog>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@/components/Card.vue'
import img1 from '@/assets/ListeBurger.jpg'
import img2 from '@/assets/ListeBurger2.jpg'
import { useCartStore } from '@/store/cart'
const cartStore = useCartStore()


const addDialog = ref(false)
const selectedCard = ref(null)

const cards = ref([
  {
    imageSrc: img1,
    titre: 'Western burger',
    description: '1,000 miles of wonder',
    prix: '13.00'
  },
  {
    imageSrc: img2,
    titre: 'Desert adventures',
    description: '500 miles of sand',
    prix: '15.00'
  }
])

function openDescription(card) {
  selectedCard.value = card
  addDialog.value = true
}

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

</script>
