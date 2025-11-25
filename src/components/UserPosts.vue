<template>
  <section class="mt-8">
    <h2 class="text-2xl font-bold text-gray-800 mb-4">
      Publicaciones del Usuario
    </h2>
    
    <div v-if="isLoading" class="text-center py-10 text-indigo-600">
      Cargando publicaciones...
    </div>
    <div v-else-if="posts.length === 0" class="text-center py-10 text-gray-500">
      Este usuario aún no tiene publicaciones.
    </div>
    
    <!-- Lista de publicaciones renderizada usando PostCard -->
    <div v-else class="space-y-6">
      <PostCard 
        v-for="post in posts" 
        :key="post.id" 
        :post="post" 
      />
    </div>
  </section>
</template>

<script setup>
import { ref, watchEffect, defineProps } from 'vue' // Agregamos defineProps
import { fetchUserPosts } from '../api/posts' 
import PostCard from './PostCard.vue' 

/**
 * @typedef {object} PostData
 * @property {string} id - ID único del post.
 * @property {string} user_id - ID del usuario.
 * @property {object} profiles - Datos del perfil unido.
 */

/**
 * @property {string} userId
 * @description El ID único del usuario cuyas publicaciones deben cargarse. Es obligatorio.
 */
const props = defineProps({
  userId: {
    type: String,
    required: true
  }
})

/**
 * @type {import('vue').Ref<Array<PostData>>} 
 * @description Lista reactiva de publicaciones cargadas para el usuario.
 */
const posts = ref([])
/**
 * @type {import('vue').Ref<boolean>} 
 * @description Indicador de estado de carga para mostrar un mensaje al usuario.
 */
const isLoading = ref(true)

/**
 * @function loadUserPosts
 * @description Llama a la API para obtener las publicaciones del usuario especificado por `props.userId`.
 * Actualiza el estado de `posts` e `isLoading`.
 * @returns {Promise<void>}
 */
async function loadUserPosts() {
  isLoading.value = true
  // fetchUserPosts puede devolver un array de posts o un objeto { error: ... }
  const result = await fetchUserPosts(props.userId) 
  
  if (Array.isArray(result)) {
    posts.value = result
  } else if (result && result.error) {
    console.error('Failed to load user posts:', result.error)
    // Se deja el array vacío si hay error
    posts.value = [] 
  }
  
  isLoading.value = false
}

/**
 * @description Efecto que observa `props.userId`. Cada vez que el ID cambie (ej. al navegar a otro perfil), 
 * se llama a `loadUserPosts` para recargar el contenido.
 */
watchEffect(() => {
  if (props.userId) {
    loadUserPosts()
  }
})
</script>