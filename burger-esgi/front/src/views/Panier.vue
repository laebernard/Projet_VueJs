<template>
  <v-container fluid>
    <h1 class="title">Mon panier</h1>

    <v-row>
      <v-col cols="12" md="7">
        <v-card>
          <v-card-title class="subtitle">Récapitulatif de la commande</v-card-title>
          <v-divider></v-divider>

          <v-card-text>
            <div v-for="item in cartStore.items" :key="item.id" class="cart-item">
              <div class="cart-item-line">
                <div>
                  <strong>{{ item.name }}</strong><br />
                  <small>{{ item.quantity }} × {{ item.price.toFixed(2) }} €</small>
                </div>
                <div>
                  {{ (item.price * item.quantity).toFixed(2) }} €
                </div>
              </div>
              <v-divider class="divider" v-if="cartStore.items.length > 1"></v-divider>
            </div>

            <v-divider class="total-divider"></v-divider>

            <div class="cart-total">
              <strong>Total :</strong>
              <strong>{{ cartStore.totalPrice.toFixed(2) }} €</strong>
            </div>
          </v-card-text>
        </v-card>
      </v-col>


      <v-col cols="12" md="5">
        <v-card class="payment-card" elevation="2">
          <v-card-title class="subtitle">Paiement</v-card-title>

          <v-card-text>
            <v-btn color="#7b6355" size="large" block class="pay-button" :to="{ name: 'commande' }">
              Valider et payer
            </v-btn>

            <div class="payment-text">Moyens de paiement acceptés</div>

            <div class="payment-icons">
              <img src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png" alt="Visa" class="payment-icon" />
              <img src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png" alt="Mastercard" class="payment-icon" />
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>

    <v-alert v-if="cartStore.items.length === 0" type="info" class="empty-alert">
      Votre panier est vide.
    </v-alert>
  </v-container>
</template>

<script setup>
import { useCartStore } from '@/store/cart'
import '@/assets/Panier.css'
const cartStore = useCartStore()
</script>
