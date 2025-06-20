<template>
  <v-container class="py-5">
    <v-card elevation="2" class="pa-5">
      <v-card-title class="text-h5 mb-4">Finaliser ma commande</v-card-title>
      <v-form ref="form" @submit.prevent="submitOrder">
        <v-row dense>
          <!-- <v-col cols="12">
            <v-text-field
              v-model="order.name"
              label="Nom"
              :rules="[rules.required]"
              required
            ></v-text-field>
          </v-col>

          <v-col cols="12">
            <v-text-field
              v-model="order.email"
              label="Email"
              :rules="[rules.required, rules.email]"
              required
            ></v-text-field>
          </v-col> -->

          <v-col cols="12">
            <v-text-field
              v-model="order.address"
              label="Adresse"
              :rules="[rules.required]"
              required
            ></v-text-field>
          </v-col>
        </v-row>

        <v-btn color="primary" type="submit" class="mt-4">Passer la commande</v-btn>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useCartStore } from '@/store/cart';

const router = useRouter();
const cartStore = useCartStore();

const order = ref({
  name: '',
  email: '',
  address: ''
});

const rules = {
  required: value => !!value || 'Ce champ est requis',
  email: value => /.+@.+\..+/.test(value) || 'Email invalide'
};

const form = ref(null);

const submitOrder = async () => {
  const result = await form.value.validate();
  if (result.valid) {
    try {
      await fakeApiCall(order.value);
      cartStore.clearCart(); 
      router.push('/confirmation');
    } catch (error) {
      alert('Une erreur est survenue lors de la commande.');
    }
  }
};

const fakeApiCall = (data) => {
  return new Promise((resolve) => {
    console.log('Commande envoyée :', data);
    setTimeout(resolve, 1000);
  });
};
</script>

<style scoped>
.v-card {
  max-width: 500px;
  margin: auto;
}
</style>