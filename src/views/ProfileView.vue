<template>
  <div class="min-h-screen bg-gray-100">
    <!-- Encabezado y navegación de vuelta -->
    <header class="bg-white shadow-sm">
      <div class="max-w-5xl mx-auto px-6 py-4">
        <router-link :to="{ name: 'Feed' }" class="text-indigo-600 hover:text-pink-600 font-medium transition duration-200">
          &larr; Volver al Feed
        </router-link>
      </div>
    </header>

    <!-- Contenido Principal del Perfil -->
    <main class="max-w-4xl mx-auto py-8 px-4">
      
      <!-- Sección de Información del Perfil -->
      <section class="bg-white p-8 rounded-2xl shadow-xl mb-8">
        
        <!-- Estado de Carga / Perfil encontrado -->
        <div v-if="profile" class="text-center">
            
            <!-- Avatar (Inicial del nombre de usuario) -->
            <div class="w-24 h-24 mx-auto rounded-full bg-pink-500 flex items-center justify-center text-white text-4xl font-bold shadow-lg">
                {{ profile.username ? profile.username.charAt(0).toUpperCase() : '?' }}
            </div>

            <div class="mt-6">
                <h1 class="text-4xl font-extrabold text-gray-900">@{{ profile.username }}</h1>
                <p class="text-gray-600 text-lg mt-1">{{ profile.full_name || 'Sin nombre completo' }}</p>
                <p class="text-sm text-gray-400 mt-2">
                    Miembro desde: {{ new Date(profile.created_at).toLocaleDateString() }}
                </p>
            </div>
            
            <!-- Formulario de Edición (Solo si es el perfil del usuario actual) -->
            <div v-if="isMyProfile" class="mt-10 border-t pt-8 border-gray-100 max-w-sm mx-auto">
                <h3 class="text-xl font-bold text-gray-700 mb-5">Actualizar Perfil</h3>
                <form @submit.prevent="saveProfileChanges" class="flex flex-col gap-4">
                    <input 
                        v-model="editName" 
                        type="text" 
                        placeholder="Nombre completo" 
                        class="text-base border border-gray-300 rounded-xl px-4 py-3 focus:ring-pink-500 focus:border-pink-500 transition duration-150"
                    >
                    <button 
                        type="submit" 
                        class="w-full py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition duration-150"
                    >
                        Guardar Cambios
                    </button>
                </form>
            </div>
        </div>
        
        <p v-else class="text-center text-gray-500 py-10">Cargando perfil o el usuario no existe...</p>
        
      </section>

      <!-- Componente para mostrar las publicaciones del usuario -->
      <UserPosts :user-id="route.params.id" />
    </main>
    
    <!-- Modal de Mensajes (No usar alert() o confirm()) -->
    <div v-if="messageBox.show" class="fixed inset-0 bg-gray-900 bg-opacity-40 flex items-center justify-center z-50 p-4">
        <div class="bg-white p-8 rounded-2xl shadow-2xl max-w-xs w-full text-center transform transition-all duration-300 scale-100">
            <h4 class="font-bold text-2xl mb-3" :class="{'text-green-600': messageBox.type === 'success', 'text-red-600': messageBox.type === 'error'}">
                {{ messageBox.type === 'success' ? '¡Hecho!' : 'Algo falló' }}
            </h4>
            <p class="text-gray-700 mb-6">{{ messageBox.text }}</p>
            <button @click="messageBox.show = false" class="bg-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:bg-indigo-700 transition">Cerrar</button>
        </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import { supabase } from '../supabase'
import { fetchProfile, updateProfile } from '../api/profiles'
import UserPosts from '../components/UserPosts.vue'

const route = useRoute()

/**
 * @typedef {object} ProfileData
 * @property {string} id - ID de Supabase.
 * @property {string} username - Nombre de usuario.
 * @property {string | null} full_name - Nombre completo.
 * @property {string} created_at - Fecha de registro.
 */

/**
 * @type {import('vue').Ref<ProfileData | null>}
 * @description Los datos del perfil que se están visualizando.
 */
const profile = ref(null)
/**
 * @type {import('vue').Ref<object | null>}
 * @description Objeto que contiene los datos del usuario actualmente autenticado (obtenido de la sesión).
 */
const currentUser = ref(null)
/**
 * @type {import('vue').Ref<string>}
 * @description El valor del nombre completo en el formulario de edición.
 */
const editName = ref('')
/**
 * @type {import('vue').Ref<{ show: boolean, text: string, type: 'success' | 'error' }>}
 * @description Estado para controlar la visibilidad y contenido del modal de mensajes.
 */
const messageBox = ref({ show: false, text: '', type: '' })

/**
 * @computed
 * @description Determina si el perfil que se está visualizando pertenece al usuario logueado.
 * @returns {boolean}
 */
const isMyProfile = computed(() => {
  return currentUser.value && profile.value && currentUser.value.id === profile.value.id
})

/**
 * @function showMessage
 * @description Muestra el modal de mensajes con el texto y tipo especificados.
 * @param {string} text - Contenido del mensaje.
 * @param {'success' | 'error'} type - Tipo de mensaje para aplicar estilos.
 */
function showMessage(text, type) {
    messageBox.value = { show: true, text, type };
}

/**
 * @function loadData
 * @description Carga los datos del perfil y la sesión del usuario actual.
 * @returns {Promise<void>}
 */
async function loadData() {
  // 1. Obtener la sesión para identificar al usuario actual
  const { data: { session } } = await supabase.auth.getSession()
  if (session) {
    currentUser.value = session.user
  } else {
    currentUser.value = null
  }
  
  // 2. Cargar el perfil del ID de la ruta
  const profileData = await fetchProfile(route.params.id)
  
  if (profileData && !profileData.error) {
    profile.value = profileData
    // Inicializar el campo de edición si es el perfil del usuario actual
    editName.value = profileData.full_name || ''
  } else {
    profile.value = null // Perfil no encontrado o error
  }
}

/**
 * @function saveProfileChanges
 * @description Llama a la API para actualizar el nombre completo del usuario.
 * @returns {Promise<void>}
 */
async function saveProfileChanges() {
  if (!isMyProfile.value) return // Solo se puede guardar si es el propio perfil
  
  const result = await updateProfile(currentUser.value.id, { full_name: editName.value })

  if (!result.error) {
    // Actualiza el dato localmente en el objeto profile para que se vea reflejado inmediatamente
    profile.value.full_name = editName.value
    showMessage('¡Tu nombre ha sido actualizado con éxito!', 'success')
  } else {
    showMessage('Error al actualizar perfil: ' + result.error.message, 'error')
  }
}

/**
 * @lifecycle
 * @description Hook que se ejecuta al montar el componente para cargar los datos iniciales.
 */
onMounted(loadData)

/**
 * @watcher
 * @description Observa cambios en el parámetro 'id' de la ruta (navegación entre perfiles) y recarga los datos.
 */
watch(() => route.params.id, loadData)
</script>