<template>
  <main class="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
    <div class="max-w-md w-full space-y-8 p-10 bg-white shadow-2xl rounded-xl border border-gray-100">
      <header>
        <h2 class="text-center text-4xl font-extrabold text-gray-900">
          Registrarse en PetPost
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          ¡Únete a la comunidad de amantes de las mascotas!
        </p>
      </header>
      
      <form @submit.prevent="handleSignUp" class="mt-8 space-y-5">
        
        <!-- Nombre de Usuario -->
        <div>
          <label for="username" class="sr-only">Nombre de Usuario</label>
          <input 
            id="username" 
            type="text" 
            required
            v-model="username" 
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition sm:text-sm"
            placeholder="Nombre de Usuario (único, requerido)"
          >
        </div>

        <!-- Nombre Completo (Opcional) -->
        <div>
          <label for="fullName" class="sr-only">Nombre Completo</label>
          <input 
            id="fullName" 
            type="text" 
            v-model="fullName" 
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition sm:text-sm"
            placeholder="Nombre Completo (Opcional)"
          >
        </div>

        <!-- Correo Electrónico -->
        <div>
          <label for="email-address" class="sr-only">Correo Electrónico</label>
          <input 
            id="email-address" 
            type="email" 
            autocomplete="email" 
            required
            v-model="email" 
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition sm:text-sm"
            placeholder="Correo Electrónico"
          >
        </div>

        <!-- Contraseña -->
        <div>
          <label for="password" class="sr-only">Contraseña</label>
          <input 
            id="password" 
            type="password" 
            autocomplete="new-password" 
            required
            v-model="password" 
            class="appearance-none relative block w-full px-4 py-3 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-lg focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 transition sm:text-sm"
            placeholder="Contraseña"
          >
        </div>

        <!-- Mensaje de Error -->
        <p v-if="error" class="text-red-600 font-medium text-sm text-center p-2 bg-red-50 rounded-lg border border-red-200">
            {{ error }}
        </p>

        <!-- Botón de Registro -->
        <div>
          <button 
            type="submit" 
            :disabled="isLoading"
            class="group relative w-full flex justify-center py-3 px-4 border border-transparent text-md font-bold rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition transform hover:scale-[1.01]"
          >
            <!-- Ícono de carga condicional -->
            <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isLoading ? 'Registrando...' : 'Registrarse' }}
          </button>
        </div>
      </form>

      <!-- Enlace a Login -->
      <div class="text-center pt-4 border-t border-gray-100">
        <router-link :to="{ name: 'Login' }" class="text-sm font-medium text-indigo-600 hover:text-indigo-500 transition">
          ¿Ya tienes cuenta? Inicia Sesión
        </router-link>
      </div>
    </div>
  </main>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { signUp } from '../api/auth'

const router = useRouter()

/**
 * @type {import('vue').Ref<string>} Correo electrónico del usuario.
 */
const email = ref('')
/**
 * @type {import('vue').Ref<string>} Contraseña del usuario.
 */
const password = ref('')
/**
 * @type {import('vue').Ref<string>} Nombre de usuario (debe ser único).
 */
const username = ref('')
/**
 * @type {import('vue').Ref<string>} Nombre completo del usuario (opcional).
 */
const fullName = ref('')
/**
 * @type {import('vue').Ref<string | null>} Almacena el mensaje de error si el registro falla.
 */
const error = ref(null)
/**
 * @type {import('vue').Ref<boolean>} Indica si la solicitud de registro está en curso.
 */
const isLoading = ref(false)

/**
 * @function handleSignUp
 * @description Maneja el envío del formulario de registro. Llama a la función de la API para crear un nuevo usuario y su perfil.
 * @returns {Promise<void>}
 */
async function handleSignUp() {
  isLoading.value = true
  error.value = null

  // Llamar a la función de la API para registrar
  const result = await signUp(email.value, password.value, username.value, fullName.value)
  
  isLoading.value = false

  if (result.error) {
    // Si hay un error de Supabase o API, mostrarlo al usuario
    error.value = 'Error de Registro: ' + result.error
  } else {
    // Si el registro es exitoso, redirigir al feed
    router.push({ name: 'Feed' })
  }
}
</script>