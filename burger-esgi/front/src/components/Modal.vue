<template>
  <v-card class="mx-auto" :max-width="maxWidth">
    <v-img :height="imageHeight" :src="imageSrc" cover></v-img>

    <v-card-title>{{ title }}</v-card-title>
    <v-card-subtitle>{{ subtitle }}</v-card-subtitle>

    <v-card-actions>
      <v-btn @click="emit('open')">Détails</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
const emit = defineEmits(['open'])

defineProps({
  imageSrc: String,
  title: String,
  subtitle: String,
  maxWidth: {
    type: [String, Number],
    default: 400
  },
  imageHeight: {
    type: String,
    default: '200px'
  }
})
</script>
