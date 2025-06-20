<script setup lang="ts">
import Menu from './components/Menu.vue'
</script>

<template>
  <v-app>
    <Menu />
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

