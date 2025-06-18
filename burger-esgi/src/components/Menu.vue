<template>
    <v-app-bar>

      <v-toolbar-title>Mon Application</v-toolbar-title>
      <div class="center-buttons">
        <v-btn text :to="{ name: 'home' }">Accueil</v-btn>
        <v-btn text :to="{ name: 'burgers' }">Nos burger</v-btn>
      </div>
      
      <v-spacer></v-spacer>

      <v-btn icon :to="{ name: 'panier' }">
        <v-icon class="cart-icon">mdi-cart</v-icon>
      </v-btn>

    </v-app-bar>
</template>