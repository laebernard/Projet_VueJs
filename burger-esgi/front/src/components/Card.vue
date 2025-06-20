<template>
  <v-card
    :max-width="maxWidth"
    class="hoverable-card"
    @click="emit('open')"
  >
    <v-img :height="imageHeight" :src="imageSrc" cover></v-img>

    <v-card-title>{{ title }}</v-card-title>
    <v-card-subtitle>{{ subtitle }}</v-card-subtitle>
    <v-card-text><strong>{{ prix.toFixed(2) }} €</strong></v-card-text>
    <v-card-actions>
      <v-btn color="green" @click.stop="emit('add')">Ajouter au panier</v-btn>
    </v-card-actions>
  </v-card>
</template>

<script setup>
const emit = defineEmits(['open', 'add'])

defineProps({
  imageSrc: String,
  title: String,
  subtitle: String,
  prix: Number,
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

<style scoped>
.hoverable-card {
  cursor: pointer;
  transition: box-shadow 0.3s ease;
}

.hoverable-card:hover {
  box-shadow: 0 8px 16px rgba(0,0,0,0.2);
}
</style>
