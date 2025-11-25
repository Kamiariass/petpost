import { supabase } from '../supabase' 

/**
 * @typedef {object} ProfileResult
 * @property {string} [error] - Mensaje de error si la operación falla.
 * @property {object | Array<object>} [data] - Datos del perfil o array si la operación es exitosa.
 */

/**
 * @function fetchProfile
 * @description Obtiene los datos del perfil de un usuario específico de la tabla 'profiles'.
 * Utiliza '.single()' para asegurar que solo se retorna un registro.
 * @param {string} userId - El ID único del usuario (coincide con el ID de auth de Supabase).
 * @returns {Promise<object | {error: string}>} Retorna el objeto del perfil si es exitoso, o un objeto con 'error' si falla.
 */
export async function fetchProfile(userId) {
    const { data, error } = await supabase
        .from('profiles')
        .select(`id, username, full_name, created_at`)
        .eq('id', userId)
        .single() // Espera un solo resultado
        
    if (error) {
        console.error('Error fetching profile:', error)
        // Maneja el caso en que el perfil no se encuentre (row not found)
        return { error: error.message }
    }
    
    // Si es exitoso, devuelve directamente el objeto de datos del perfil
    return data
}

/**
 * @function updateProfile
 * @description Actualiza campos específicos de un perfil de usuario, buscando por el ID.
 * @param {string} userId - El ID único del usuario cuyo perfil se actualizará.
 * @param {object} updates - Un objeto que contiene los campos a actualizar (ej: { full_name: 'Nuevo Nombre' }).
 * @returns {Promise<ProfileResult>} Objeto con 'data' (el perfil actualizado) si es exitoso o 'error' si falla.
 */
export async function updateProfile(userId, updates) {
    const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', userId)
        .select() // Pide que retorne los datos actualizados
    
    if (error) {
        console.error('Error updating profile:', error)
        return { error: error.message }
    }
    
    return { data }
}