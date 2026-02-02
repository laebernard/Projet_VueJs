<template>
  <v-container class="form-container bg-color-black" fluid style="background-color:antiquewhite">
    <v-card elevation="2" class="pa-5">
      <div style="display:flex;justify-content:center;"><img :src="logo" alt="logo" class="logo" loading="lazy" style="width:115px;justify-content:center;" /></div>
      <v-card-title class="text-h5 mb-4">Connectez-vous</v-card-title>
      <v-form ref="form" @submit.prevent="submitLogin" v-model="valid" class="form-content">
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

        <v-btn :disabled="!valid" type="submit" color="#7b6355" class="mb-4">Se connecter</v-btn>

        <p>
          Vous n'avez pas de compte ?
          <router-link to="/inscription" class="inscription-link" style="color:#7b6355;" >
            <strong> Inscrivez-vous </strong>
          </router-link>
        </p>
        <v-alert v-if="error" type="error" dense>{{ error }}</v-alert>
      </v-form>
    </v-card>
  </v-container>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useUserStore } from '@/store/user'
import '@/assets/connexion.css'
import logo from '@/assets/logo.png'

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
    const res = await fetch('http://localhost:3000/login', {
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
    userStore.setUser(data.user, data.accessToken)
    localStorage.setItem('token', data.accessToken)

    router.push('/acceuil')
  } catch (e) {
    error.value = 'Erreur de mot de passe ou email'
  }
}


</script>
