import { supabase } from '../supabase' 

/**
 * @typedef {object} PostResult
 * @property {string} [error] - Mensaje de error si la operación falla.
 * @property {Array<object>} [data] - Array de objetos de publicación si la operación es exitosa.
 */

/**
 * @function createPost
 * @description Crea una nueva publicación en la tabla 'posts'.
 * @param {string} content - Contenido de texto del post.
 * @param {string} image_url - URL de la imagen asociada al post.
 * @param {string} user_id - ID del usuario que crea el post.
 * @returns {Promise<PostResult>} Objeto con 'data' (el post creado) si es exitoso o 'error' si falla.
 */
export async function createPost(content, image_url, user_id) {
    const { data, error } = await supabase
        .from('posts')
        .insert([{ content, image_url, user_id }])
        .select()
    
    if (error) {
        console.error('Error creating post:', error.message)
        return { error: error.message }
    }
    return { data }
}

/**
 * @function fetchAllPosts
 * @description Obtiene todas las publicaciones del feed, ordenadas por fecha de creación descendente, 
 * e incluye la información del perfil del autor a través de una unión (join).
 * @returns {Promise<Array<object> | {error: string}>} Array de publicaciones si es exitoso, o un objeto con 'error' si falla.
 */
export async function fetchAllPosts() {
    const { data, error } = await supabase
        .from('posts')
        .select(`
            id, 
            created_at, 
            content, 
            image_url, 
            user_id,
            profiles (id, username, full_name)
            // ^^^ SE ELIMINÓ 'avatar_url' para solucionar el error 400
        `)
        .order('created_at', { ascending: false })
    
    if (error) {
        console.error('Error fetching all posts:', error)
        return { error: error.message }
    }
    return data
}

/**
 * @function fetchUserPosts
 * @description Obtiene todas las publicaciones de un usuario específico, ordenadas por fecha de creación descendente,
 * incluyendo la información del perfil.
 * @param {string} userId - El ID único del usuario cuyas publicaciones se desean obtener.
 * @returns {Promise<Array<object> | {error: string}>} Array de publicaciones si es exitoso, o un objeto con 'error' si falla.
 */
export async function fetchUserPosts(userId) {
    const { data, error } = await supabase
        .from('posts')
        .select(`
            id, 
            created_at, 
            content, 
            image_url, 
            user_id,
            profiles (id, username, full_name)
            // ^^^ SE ELIMINÓ 'avatar_url' para solucionar el error 400
        `)
        .eq('user_id', userId)
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching user posts:', error)
        return { error: error.message }
    }
    return data
}