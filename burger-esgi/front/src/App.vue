<script setup lang="ts">
import Menu from './components/Menu.vue'
import TheWelcome from './components/TheWelcome.vue'
import MainHeader from '@/components/header/MainHeader.vue';
import HomePage from '@/views/HomePage.vue'
</script>

<template>
  <v-app>
    <!-- <TheWelcome /> -->
    <!-- <MainHeader /> -->
    <Menu />
     <!-- <HomePage/> -->
    <v-main>
      <router-view />
    </v-main>
  </v-app>
</template>

