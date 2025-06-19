import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    prenom: '' as string,
    hasSeenModal: false,
  }),
  actions: {
    setPrenom(nom: string) {
      this.prenom = nom
    },
    markModalAsSeen() {
      this.hasSeenModal = true
    },
  },
<<<<<<< HEAD
  // persist: true
=======
  persist: true
>>>>>>> feature/ConfirmationPage
})
