// src/router/index.js

import { createRouter, createWebHistory } from 'vue-router'
import { supabase } from '../supabase'
// Importamos las vistas usando rutas relativas
import FeedView from '../views/FeedView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import ProfileView from '../views/ProfileView.vue'
import NewPostView from '../views/NewPostView.vue'

/**
 * @typedef {import('vue-router').RouteRecordRaw} RouteDefinition
 * @description Definición de una ruta para Vue Router, incluyendo meta información.
 */

/**
 * @type {RouteDefinition[]}
 * @description Array que contiene todas las definiciones de rutas de la aplicación.
 */
const routes = [
  { 
    path: '/', 
    name: 'Feed', 
    component: FeedView, 
    meta: { 
      /** @type {boolean} Indica que se requiere autenticación para acceder a esta ruta. */
      requiresAuth: true 
    } 
  },
  { 
    path: '/login', 
    name: 'Login', 
    component: LoginView,
    meta: {
      /** @type {boolean} Indica que esta es una ruta de autenticación. */
      isAuthRoute: true 
    } 
  },
  { 
    path: '/register', 
    name: 'Register', 
    component: RegisterView,
    meta: {
      /** @type {boolean} Indica que esta es una ruta de autenticación. */
      isAuthRoute: true 
    } 
  },
  { 
    path: '/profile/:id', 
    name: 'Profile', 
    component: ProfileView, 
    meta: { 
      requiresAuth: true 
    } 
  },
  { 
    path: '/new', 
    name: 'NewPost', 
    component: NewPostView, 
    meta: { 
      requiresAuth: true 
    } 
  }
]

/**
 * @description Crea la instancia del router utilizando el modo de historial basado en el navegador.
 */
const router = createRouter({
  history: createWebHistory(),
  routes
})

/**
 * @function beforeEach
 * @description Global Navigation Guard que se ejecuta antes de cada transición de ruta.
 * Controla el acceso basado en el estado de autenticación del usuario.
 * @param {import('vue-router').RouteLocationNormalized} to - La ruta a la que se navega.
 * @param {import('vue-router').RouteLocationNormalized} from - La ruta actual.
 * @param {import('vue-router').NavigationGuardNext} next - Función para resolver o redirigir la navegación.
 * @returns {Promise<void>}
 */
router.beforeEach(async (to, from, next) => {
  // 1. Obtener la sesión actual de Supabase
  const { data: { session } } = await supabase.auth.getSession()
  const isAuthenticated = !!session
  
  // si el usuario esta autenticado redirigir a Login.
  if (to.meta.requiresAuth && !isAuthenticated) {
    next({ name: 'Login' })
  
  } else if ((to.name === 'Login' || to.name === 'Register') && isAuthenticated) {
    next({ name: 'Feed' })
  
  } else {
    next()
  }
})

export default router