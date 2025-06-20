import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    prenom: '' as string,
    hasSeenModal: false,
    token: '' as string,
    email: '' as string,
  }),
  getters: {
    isLoggedIn: (state) => !!state.token && state.token.length > 0,
  },
  actions: {
    setPrenom(nom: string) {
      this.prenom = nom
    },
    markModalAsSeen() {
      this.hasSeenModal = true
    },
    setUser(user: { prenom?: string, email?: string }, token: string) {
      if (user.prenom) this.prenom = user.prenom
      if (user.email) this.email = user.email
      this.token = token
      localStorage.setItem('token', token)
    },
    logout() {
      this.prenom = ''
      this.email = ''
      this.token = ''
      this.hasSeenModal = false
      localStorage.removeItem('token')
    },
  },
  persist: true
})
