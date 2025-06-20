<template>
  <v-container>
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

      <v-btn :disabled="!valid" type="submit" color="primary">S'inscrire</v-btn>

      <v-alert v-if="error" type="error" dense>{{ error }}</v-alert>
    </v-form>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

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

    // succès, redirige vers login
    router.push('/connexion')
  } catch (e) {
    error.value = 'Erreur réseau'
  }
}
</script>
