<template>
  <v-container fluid>
    <h1>Mon panier</h1>


    <h2 v-if="cartStore.items.length > 0">
      Total panier : {{ cartStore.totalPrice.toFixed(2) }} €
    </h2>
    <p v-else>Votre panier est vide.</p>
  </v-container>
</template>

<script setup>
import { useCartStore } from '@/store/cart'
const cartStore = useCartStore()
</script>
