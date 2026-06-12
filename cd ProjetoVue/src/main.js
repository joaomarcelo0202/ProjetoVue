import { createApp } from 'vue'
import App from './App.vue'
import router from './router' // Certifique-se de que essa linha existe!

const app = createApp(App)

app.use(router) // Certifique-se de que essa linha também existe!

app.mount('#app')