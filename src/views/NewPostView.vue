<template>
  <div class="min-h-screen bg-gray-100 flex flex-col">
    <!-- Encabezado de la Vista de Nuevo Post -->
    <header class="bg-white shadow-md">
      <div class="max-w-3xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 class="text-2xl font-bold text-gray-800">Crear Publicación</h1>
        <!-- Enlace para cancelar y volver al Feed -->
        <router-link :to="{ name: 'Feed' }" class="text-indigo-600 hover:text-pink-600 font-medium transition duration-200">
          Cancelar
        </router-link>
      </div>
    </header>

    <!-- Contenido Principal: Formulario de Creación -->
    <main class="flex-grow container mx-auto px-4 py-12 max-w-xl">
      <div class="bg-white p-8 rounded-xl shadow-2xl">
        
        <form @submit.prevent="handleSubmit" class="space-y-8">
          
          <!-- SECCIÓN DE IMAGEN -->
          <div>
            <label for="imageUrl" class="block text-sm font-semibold text-gray-700 mb-2">URL de la Imagen</label>
            <input 
              id="imageUrl"
              v-model="imageUrl"
              type="url" 
              required
              placeholder="https://ejemplo.com/mi-perro-o-gato.jpg"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500 transition duration-150"
              >
            <p class="text-xs text-gray-500 mt-2">Pega una URL de imagen externa de tu mascota.</p>
          </div>

          <!-- SECCIÓN DE CONTENIDO (DESCRIPCIÓN) -->
          <div>
            <label for="content" class="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
            <textarea 
              id="content"
              v-model="content"
              required
              rows="5"
              placeholder="Cuéntanos sobre esta foto de tu mascota, ¿qué está haciendo?"
              class="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-pink-500 focus:border-pink-500 resize-none transition duration-150"
            ></textarea>
          </div>

          <!-- BOTÓN DE ENVÍO -->
          <button 
            type="submit" 
            :disabled="isLoading"
            class="w-full flex justify-center py-3 px-4 border border-transparent text-lg font-bold rounded-lg text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 disabled:opacity-50 transition transform hover:scale-[1.01]"
          >
            <!-- Ícono de carga condicional -->
            <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
              <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            {{ isLoading ? 'Publicando...' : 'Publicar Foto' }}
          </button>
        </form>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase'
import { createPost } from '../api/posts'

const router = useRouter()

/**
 * @type {import('vue').Ref<string>} URL de la imagen que el usuario desea publicar.
 */
const imageUrl = ref('')
/**
 * @type {import('vue').Ref<string>} Contenido (descripción) del post.
 */
const content = ref('')
/**
 * @type {import('vue').Ref<boolean>} Estado de carga para el botón de envío.
 */
const isLoading = ref(false)

/**
 * @function handleSubmit
 * @description Maneja el envío del formulario para crear un nuevo post.
 * Obtiene el ID del usuario autenticado, llama a la API para crear el post y redirige al feed.
 * @returns {Promise<void>}
 */
async function handleSubmit() {
  isLoading.value = true
  
  try {
    // 1. Obtener la sesión actual para el user_id
    const { data: { session } } = await supabase.auth.getSession()
    
    if (session) {
      const userId = session.user.id
      
      // 2. Crear el post
      const result = await createPost(content.value, imageUrl.value, userId)
      
      if (result.error) {
        // En un caso real, mostraríamos un error al usuario. Por ahora, solo log.
        console.error('Error al crear el post:', result.error)
      } else {
        // 3. Redirigir al Feed si es exitoso
        router.push({ name: 'Feed' }) 
      }
    } else {
      console.error("Usuario no autenticado para crear post.")
      // Opcionalmente, redirigir a Login si la sesión ha expirado
      router.push({ name: 'Login' })
    }
  } catch (e) {
    console.error("Error inesperado en handleSubmit:", e)
  } finally {
    isLoading.value = false
  }
}
</script>