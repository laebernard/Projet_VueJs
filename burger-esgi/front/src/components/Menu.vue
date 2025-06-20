<template>
  <v-app-bar style="background-color: #f8f8ee">
    <div><img :src="logo" alt="logo" class="logo" loading="lazy" style="width:90px;padding:2px 2px 2px 16px;" /></div>
    <v-spacer></v-spacer>
    <div class="center-buttons">
      <v-btn text :to="{ name: 'home' }">Accueil</v-btn>
      <v-btn text :to="{ name: 'burgers' }">Nos burgers</v-btn>
    </div>

    <v-spacer></v-spacer>

    <v-btn icon :to="{ name: 'panier' }" class="cart-button">
      <v-badge
        :content="cartStore.totalItems"
        color="red"
        overlap
        bordered
        v-if="cartStore.totalItems > 0"
      >
        <template #badge>
          <span class="badge-content">{{ cartStore.totalItems }}</span>
        </template>
        <v-icon class="cart-icon">mdi-cart</v-icon>
      </v-badge>

      <v-icon v-else class="cart-icon">mdi-cart</v-icon>
    </v-btn>

    <v-btn icon :to="{ name: 'connexion' }" class="cart-button" @click="logout">

      <v-icon >mdi-logout</v-icon>
    </v-btn>
  </v-app-bar>
</template>

<script setup>
import { useCartStore } from '@/store/cart'
import { useUserStore } from '@/store/user'
import logo from '@/assets/logo.png'
const cartStore = useCartStore()
const userStore = useUserStore()

function logout() {
  cartStore.clearCart()
  userStore.logout()

}
</script>

<style scoped>
.cart-button {
  position: relative;
}

.badge-content {
  font-size: 0.75rem;
  padding: 2px 5px;
  border-radius: 50%;
  background-color: red;
  color: white;
}
</style>
