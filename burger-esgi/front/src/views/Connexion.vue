<template>
  <v-container>
    <v-form ref="form" @submit.prevent="submitLogin" v-model="valid">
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
        :rules="[rules.required]"
        required
      />

      <v-btn :disabled="!valid" type="submit" color="primary">Se connecter</v-btn>

      <v-alert v-if="error" type="error" dense>{{ error }}</v-alert>
    </v-form>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'

const router = useRouter()
const userStore = useUserStore()

const email = ref('')
const password = ref('')
const valid = ref(false)
const error = ref(null)
const form = ref(null)

const rules = {
  required: v => !!v || 'Ce champ est requis',
  email: v => /.+@.+\..+/.test(v) || 'Email invalide'
}

async function submitLogin() {
  if (!form.value.validate()) return

  try {
    const res = await fetch('http://localhost:3000/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: email.value,
        password: password.value
      })
    })

    if (!res.ok) {
      const data = await res.json()
      error.value = data.message || 'Email ou mot de passe incorrect'
      return
    }

    const data = await res.json()
    // Sauvegarde token et infos user dans store
    userStore.setUser(data.user)
    localStorage.setItem('token', data.token)

    router.push('/')
  } catch (e) {
    error.value = 'Erreur réseau'
  }
}
</script>
