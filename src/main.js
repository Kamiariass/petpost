import { createApp } from 'vue'
import './style.css' // Importa los estilos de Tailwind CSS
import App from './App.vue'
import router from './router' // Importa la configuración de rutas (Vue Router)

const app = createApp(App)

app.use(router) // Usa Vue Router para la navegación
app.mount('#app') // Monta la aplicación Vue en el elemento con id="app"