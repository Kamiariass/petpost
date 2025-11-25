<template>
  <main class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 p-8 bg-white shadow-xl rounded-xl">
      <header>
        <!-- Título principal -->
        <h2 class="text-center text-4xl font-extrabold text-gray-900">
          Inicia Sesión en PetPost
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Conéctate para ver las publicaciones más recientes de mascotas.
        </p>
      </header>
      
      <form @submit.prevent="handleSignIn" class="mt-8 space-y-6">
        <div>
          <label for="email" class="sr-only">Correo Electrónico</label>
          <input 
            id="email" 
            type="email" 
            required
            v-model="email" 
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm transition duration-150"
            placeholder="Correo Electrónico"
          >
        </div>
        <div>
          <label for="password" class="sr-only">Contraseña</label>
          <input 
            id="password" 
            type="password" 
            required
            v-model="password" 
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-pink-500 focus:border-pink-500 focus:z-10 sm:text-sm transition duration-150"
            placeholder="Contraseña"
          >
        </div>

        <p v-if="error" role="alert" class="text-red-600 text-sm text-center font-medium bg-red-50 p-3 rounded-lg border border-red-200">{{ error }}</p>

        <!-- Botón de Envío -->
        <button 
          type="submit" 
          :disabled="isLoading"
          class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition transform hover:scale-[1.01]"
        >
          <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="https://dev-to-uploads.s3.amazonaws.com/i/gqmymopg8bignlcfhvcx.gif" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          {{ isLoading ? 'Ingresando...' : 'Entrar' }}
        </button>
      </form>

      <div class="text-center mt-4">
        <router-link :to="{ name: 'Register' }" class="text-sm text-indigo-600 hover:text-indigo-500 font-medium transition">
          ¿No tienes cuenta? Regístrate aquí
        </router-link>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signIn } from '../api/auth'

const router = useRouter()

/**
 * @type {import('vue').Ref<string>} Estado reactivo para el correo electrónico del usuario.
 */
const email = ref('')
/**
 * @type {import('vue').Ref<string>} Estado reactivo para la contraseña del usuario.
 */
const password = ref('')
/**
 * @type {import('vue').Ref<string | null>} Almacena mensajes de error de autenticación.
 */
const error = ref(null)
/**
 * @type {import('vue').Ref<boolean>} Controla el estado de carga del formulario, deshabilitando el botón.
 */
const isLoading = ref(false)

/**
 * @function handleSignIn
 * @description Maneja el proceso de inicio de sesión. Envía las credenciales a la API de autenticación.
 * Actualiza el estado de carga, maneja errores y redirige al feed en caso de éxito.
 * @returns {Promise<void>}
 */
async function handleSignIn() {
  isLoading.value = true
  error.value = null
  
  // Llama a la función de la API de autenticación
  const result = await signIn(email.value, password.value)
  
  isLoading.value = false

  if (result && result.error) {
    // Si la función de la API devuelve un error, lo muestra al usuario
    error.value = 'Error al iniciar sesión: ' + result.error
  } else {
    // Si la autenticación es exitosa, redirige a la ruta del Feed
    router.push({ name: 'Feed' })
  }
}
</script>