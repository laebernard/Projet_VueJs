<template >
  <v-container>
    <v-card elevation="2" class="pa-5">
            <div style="display:flex;justify-content:center;"><img :src="logo" alt="logo" class="logo" loading="lazy" style="width:115px;justify-content:center;" /></div>
      <v-card-title class="text-h5 mb-4">Inscrivez-vous</v-card-title>

    <v-form ref="form" @submit.prevent="submitRegister" v-model="valid">
      <v-text-field
        v-model="email"
        label="Email"
        :rules="[rules.required, rules.email]"
        required
      />
      <v-text-field
        v-model="password"
        label="Mot de passe"
        type="password"
        :rules="[rules.required, rules.min]"
        required
      />
      <v-text-field
        v-model="confirmPassword"
        label="Confirmer mot de passe"
        type="password"
        :rules="[rules.required, confirmPasswordRule]"
        required
      />

      <v-btn :disabled="!valid" type="submit" color="#7b6355">S'inscrire</v-btn>

      <v-alert v-if="error" type="error" dense>{{ error }}</v-alert>
    </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import logo from '@/assets/logo.png'
const router = useRouter()

const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const valid = ref(false)
const error = ref(null)
const form = ref(null)

const rules = {
  required: v => !!v || 'Ce champ est requis',
  email: v => /.+@.+\..+/.test(v) || 'Email invalide',
  min: v => v.length >= 6 || 'Minimum 6 caractères'
}

const confirmPasswordRule = v => v === password.value || 'Les mots de passe ne correspondent pas'

async function submitRegister() {
  if (!form.value.validate()) return

  try {
    const res = await fetch('http://localhost:3000/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })

    if (!res.ok) {
      const data = await res.json()
      error.value = data.message || 'Erreur lors de l\'inscription'
      return
    }

    router.push('/acceuil')
  } catch (e) {
    error.value = 'Erreur réseau'
  }
}
</script>
