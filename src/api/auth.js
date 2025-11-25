import { supabase } from '../supabase' 

/**
 * @typedef {object} AuthResult
 * @property {string} [error] - Mensaje de error si la operación falla.
 * @property {object} [data] - Datos de la operación exitosa (por ejemplo, información de la sesión).
 */

/**
 * @function signUp
 * @description Registra un nuevo usuario en Supabase y, opcionalmente, añade datos de perfil iniciales
 * (username y full_name) a los metadatos del usuario.
 * @param {string} email - Correo electrónico del nuevo usuario.
 * @param {string} password - Contraseña del nuevo usuario (mínimo 6 caracteres).
 * @param {string} username - Nombre de usuario que se almacenará en los metadatos.
 * @param {string} fullName - Nombre completo del usuario que se almacenará en los metadatos.
 * @returns {Promise<AuthResult>} Objeto con 'data' si es exitoso o 'error' si falla.
 */
export async function signUp(email, password, username, fullName) {
    const { data: authData, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
            // Los datos se almacenan en el campo user_metadata de Supabase Auth
            data: {
                username: username,
                full_name: fullName
            }
        }
    })
    
    if (authError) {
        return { error: authError.message }
    }
    
    // Devuelve los datos de la sesión y el usuario creado
    return { data: authData }
}

/**
 * @function signIn
 * @description Inicia sesión de un usuario existente con correo electrónico y contraseña.
 * @param {string} email - Correo electrónico del usuario.
 * @param {string} password - Contraseña del usuario.
 * @returns {Promise<AuthResult>} Objeto con 'data' si es exitoso (incluye la sesión) o 'error' si falla.
 */
export async function signIn(email, password) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })
    
    if (error) {
        return { error: error.message }
    }
    
    // Devuelve los datos de la sesión
    return { data }
}

/**
 * @function signOut
 * @description Cierra la sesión del usuario actualmente autenticado.
 * @returns {Promise<{success: boolean} | {error: string}>} Objeto con 'success: true' si es exitoso o 'error' si falla.
 */
export async function signOut() {
    const { error } = await supabase.auth.signOut()
    
    if (error) {
        return { error: error.message }
    }
    
    return { success: true }
}