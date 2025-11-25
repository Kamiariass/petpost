<template>
  <article class="post-card">
    <header class="flex items-center justify-between mb-5 pb-3 border-b border-gray-100">
      <router-link 
        :to="{ name: 'Profile', params: { id: post.user_id } }"
        class="flex items-center space-x-4 group"
      >
        <!-- Avatar generado a partir de la primera letra del username -->
        <div class="avatar-lg">
          {{ post.profiles.username ? post.profiles.username[0].toUpperCase() : '?' }}
        </div>
        <div>
          <!-- Nombre de usuario -->
          <h3 class="text-xl font-extrabold text-gray-900 group-hover:text-indigo-600 transition">
            @{{ post.profiles.username || 'Usuario Desconocido' }}
          </h3>
          <!-- Nombre completo (opcional) -->
          <p v-if="post.profiles.full_name" class="text-sm text-gray-500">
            {{ post.profiles.full_name }}
          </p>
        </div>
      </router-link>
      <!-- Indicador de tiempo desde la publicación -->
      <span class="text-sm text-gray-400">
        Publicado {{ timeSince(post.created_at) }}
      </span>
    </header>

    <div class="space-y-5">
      <!-- Contenido de texto del post -->
      <p class="text-gray-800 text-lg leading-relaxed whitespace-pre-wrap">{{ post.content }}</p>
      <!-- Imagen del post (condicional) -->
      <div v-if="post.image_url" class="relative max-h-96 w-full overflow-hidden">
        <img 
          :src="post.image_url" 
          :alt="post.content" 
          class="w-full object-cover h-full"
        />
      </div>
    </div>
  </article>
</template>

<script setup>
import { defineProps } from 'vue'

/**
 * @typedef {object} PostData
 * @property {string} user_id - ID del usuario autor del post.
 * @property {string} created_at - Timestamp de creación del post.
 * @property {string} content - Contenido de texto del post.
 * @property {string} [image_url] - URL de la imagen.
 * @property {object} profiles - Objeto con datos del perfil unido.
 * @property {string} profiles.username - Nombre de usuario.
 * @property {string} [profiles.full_name] - Nombre completo del usuario.
 */

/**
 * @property {object} post
 * @type {import('vue').PropType<PostData>}
 * @description La publicación completa, incluyendo datos del perfil. Es obligatoria.
 */
const props = defineProps({
  post: {
    type: Object,
    required: true
  }
})

/**
 * @function timeSince
 * @description Calcula el tiempo transcurrido desde la fecha proporcionada hasta ahora, 
 * y lo formatea en un string legible (hace X minutos, días, etc.).
 * @param {string} dateString - La fecha de creación en formato ISO 8601.
 * @returns {string} Una cadena de texto que describe el tiempo transcurrido (ej: "hace 5 minutos").
 */
function timeSince(dateString) {
    const date = new Date(dateString)
    const seconds = Math.floor((new Date() - date) / 1000)

    let interval = seconds / 31536000;
    if (interval >= 1) return `hace ${Math.floor(interval)} ${Math.floor(interval) > 1 ? "años" : "año"}`;
    
    interval = seconds / 2592000;
    if (interval >= 1) return `hace ${Math.floor(interval)} ${Math.floor(interval) > 1 ? "meses" : "mes"}`;
    
    interval = seconds / 86400;
    if (interval >= 1) return `hace ${Math.floor(interval)} ${Math.floor(interval) > 1 ? "días" : "día"}`;
    
    interval = seconds / 3600;
    if (interval >= 1) return `hace ${Math.floor(interval)} ${Math.floor(interval) > 1 ? "horas" : "hora"}`;
    
    interval = seconds / 60;
    if (interval >= 1) return `hace ${Math.floor(interval)} ${Math.floor(interval) > 1 ? "minutos" : "minuto"}`;
    
    // Simplificamos la respuesta para segundos
    return `hace pocos segundos`
}
</script>