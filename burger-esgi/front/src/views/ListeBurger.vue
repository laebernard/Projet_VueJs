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
        :name="card.name"
        :subtitle="card.description"
        :price="card.price"
        @open="openDescription(card)"
        @add="addToCart(card)"
      />

      </v-col>
    </v-row>
  </v-container>

<v-dialog v-model="addDialog" max-width="400">
  <v-card class="dialog-card">
    <v-card-title class="dialog-title">
      {{ selectedCard?.name || 'Détails' }}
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
      <p><strong>Prix : {{ selectedCard?.price }} €</strong></p>


      <div v-if="customIngredients.length > 0">
        <h3>Ingrédients</h3>
        <v-list dense>
          <v-list-item
            v-for="(ingredient, index) in customIngredients"
            :key="index"
          >
            <v-list-item-title>{{ ingredient.name }}</v-list-item-title>
            <v-list-item-action style="padding:8px;justify-content:center;">
              <v-btn icon size="small" @click="decreaseIngredient(index)">
                <v-icon>mdi-minus</v-icon>
              </v-btn>
              <span class="mx-1">{{ ingredient.qty }}</span>
              <v-btn icon size="small" @click="increaseIngredient(index)">
                <v-icon>mdi-plus</v-icon>
              </v-btn>
            </v-list-item-action>
          </v-list-item>
        </v-list>
      </div>

      <div style="width: 50%;">
        <label for="quantity-input" style="display: block; margin-bottom: 4px;">Quantité</label>
        <v-number-input
          id="quantity-input"
          control-variant="split"
          v-model="selectedQty"
          :min="1"
          @update:modelValue="onQuantityChange"
        />
      </div>


    </v-card-text>

    <v-card-actions class="dialog-actions">
      <v-btn color="green" @click="addSelectedToCart">Ajouter au panier</v-btn>
      <v-btn color="red" @click="addDialog = false">Fermer</v-btn>
    </v-card-actions>
  </v-card>
</v-dialog>

</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Card from '@/components/Card.vue'
import { useCartStore } from '@/store/cart'

const cartStore = useCartStore()
const addDialog = ref(false)
const selectedCard = ref<any>(null)
const cards = ref<any[]>([])
const customIngredients = ref<{ name: string, qty: number }[]>([])
const selectedQty = ref(1)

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

function openDescription(card: any) {
  selectedCard.value = card
  addDialog.value = true
  selectedQty.value = 1
  customIngredients.value = card.ingredients.map((ing: string) => ({
    name: ing,
    qty: 1
  }))
}

function addToCart(card: any, ingredients = null, quantity = 1) {
  cartStore.addToCart({
  name: card.name,
  description: card.description,
  price: parseFloat(card.price),
  imageSrc: card.imageSrc
}, quantity)

}

function addSelectedToCart() {
  if (selectedCard.value) {
    addToCart(selectedCard.value, customIngredients.value, selectedQty.value)
    addDialog.value = false
  }
}

function increaseIngredient(index: number) {
  customIngredients.value[index].qty++
}

function decreaseIngredient(index: number) {
  if (customIngredients.value[index].qty > 0) {
    customIngredients.value[index].qty--
  }
}

function onQuantityChange(newQty: number) {
  selectedQty.value = newQty
}
</script>
