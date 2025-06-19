import 'vuetify/styles' 
import { createApp } from 'vue'
import App from './App.vue'
import '@mdi/font/css/materialdesignicons.css'
import { createPinia } from 'pinia'
import piniaPersist from 'pinia-plugin-persistedstate'

import router from './router'
import { vuetify } from './plugins/vuetify'

const app = createApp(App)
const pinia = createPinia()
pinia.use(piniaPersist) 

app.use(pinia)           
app.use(router)
app.use(vuetify)

app.mount('#app')


