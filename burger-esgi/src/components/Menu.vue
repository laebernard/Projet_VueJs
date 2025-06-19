<template>
    <v-app-bar style="background-color: #f8f8ee;">

      <v-toolbar-title>Mon Application</v-toolbar-title>
      <div class="center-buttons">
        <v-btn text :to="{ name: 'home' }">Accueil</v-btn>
        <v-btn text :to="{ name: 'hello' }">À propos</v-btn>
      </div>
      
      <v-spacer></v-spacer>

      <v-btn icon>
        <v-icon class="cart-icon">mdi-cart</v-icon>
      </v-btn>

    </v-app-bar>
</template>