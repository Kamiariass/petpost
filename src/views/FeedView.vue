<template>
  <div class="min-h-screen bg-gray-100">
    <!-- BARRA DE NAVEGACIÓN PRINCIPAL -->
    <header class="main-navbar">
      <nav class="main-navbar-nav">
        
        <!-- LOGOTIPO -->
        <h1 class="nav-logo">
            <span>🐾</span> 
            <span>PetPost</span>
        </h1>
        
        <!-- ACCIONES DE USUARIO -->
        <div class="nav-actions">
            
            <!-- Botón para crear nuevo post -->
            <router-link 
                :to="{ name: 'NewPost' }" 
                class="bg-pink-400 text-white px-5 py-2 rounded-full font-bold text-base shadow-lg hover:bg-pink-500 transition transform hover:scale-105"
            >
                + Nuevo Post
            </router-link>
            
            <!-- Enlace al perfil del usuario actual -->
            <router-link 
                v-if="currentUserId"
                :to="{ name: 'Profile', params: { id: currentUserId } }"
                class="nav-icon"
                title="Mi Perfil"
            >
                👤 
            </router-link>
            
            <!-- Botón para cerrar sesión -->
            <button @click="handleLogout" class="text-indigo-300 hover:text-red-300 text-base font-medium transition">
                Salir
            </button>
        </div>
      </nav>
    </header>

    <!-- CONTENIDO PRINCIPAL: EL FEED -->
    <main class="max-w-2xl mx-auto py-8 px-4">
      <h2 class="sr-only">Feed de Publicaciones</h2>

      <div v-if="isLoading" class="text-center py-10 text-indigo-600">
        <p>Cargando el feed...</p>
      </div>

      <div v-else-if="posts.length === 0" class="text-center py-10 text-gray-500">
        <p>¡No hay publicaciones aún! Sé el primero en subir una foto.</p>
      </div>

      <div v-else class="space-y-6">
        <!-- Renderiza el componente PostCard para cada publicación -->
        <PostCard 
          v-for="post in posts" 
          :key="post.id" 
          :post="post" 
        />
      </div>
    </main>

    <!-- PIE DE PÁGINA -->
    <footer>
        <p class="text-center text-gray-500 text-sm py-4">
            &copy; 2025 PetPost. Creado por Kamila Arias y Anahi Acebo.
        </p>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { supabase } from '../supabase'
import { fetchAllPosts } from '../api/posts'
import { signOut } from '../api/auth'
import PostCard from '../components/PostCard.vue'

const router = useRouter()

/**
 * @typedef {object} PostData
 * @property {string} id - ID único del post.
 * @property {string} created_at - Timestamp de creación.
 * @property {object} profiles - Datos del perfil del autor.
 */

/**
 * @type {import('vue').Ref<Array<PostData>>} 
 * @description Lista reactiva de todas las publicaciones para el feed, incluyendo datos de perfil.
 */
const posts = ref([])
/**
 * @type {import('vue').Ref<boolean>} 
 * @description Estado reactivo para gestionar el indicador de carga del feed.
 */
const isLoading = ref(true)
/**
 * @type {import('vue').Ref<string | null>} 
 * @description ID del usuario actualmente autenticado, usado para el enlace directo al perfil. Es null si no hay sesión.
 */
const currentUserId = ref(null)

/**
 * @function handleLogout
 * @description Cierra la sesión del usuario a través de la API de autenticación de Supabase y redirige a la vista de Login.
 * @returns {Promise<void>}
 */
async function handleLogout() {
  await signOut()
  router.push({ name: 'Login' })
}

/**
 * @function setupFeed
 * @description Inicializa el componente: obtiene el ID del usuario actual y carga todas las publicaciones del feed.
 * @returns {Promise<void>}
 */
async function setupFeed() {
  try {
    isLoading.value = true

    // 1. Obtener la sesión actual
    const { data: { session } } = await supabase.auth.getSession()
    if (session) {
      currentUserId.value = session.user.id
    }

    // 2. Cargar todas las publicaciones
    const result = await fetchAllPosts()
    if (Array.isArray(result)) {
      posts.value = result
    } else if (result && result.error) {
      console.error('Error al cargar el feed:', result.error)
      posts.value = []
    }
    
  } catch (error) {
    console.error('Error general al configurar el feed:', error)
    posts.value = []
  } finally {
    isLoading.value = false
  }
}

/**
 * @lifecycle
 * @description Hook de ciclo de vida que se ejecuta al montar el componente para iniciar la carga del feed.
 */
onMounted(setupFeed)
</script>