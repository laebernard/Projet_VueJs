<script setup lang="ts">
import Menu from './components/Menu.vue'
import { computed } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
const isPublicRoute = computed(() => route.path === '/' || route.path === '/inscription' || route.path === '/connexion');
</script>

<template>
    <v-app v-if="!isPublicRoute">
    <Menu />
    <v-main>
      <router-view />
    </v-main>
  </v-app>
   <div v-else>
    <router-view />
    </div>
</template>

