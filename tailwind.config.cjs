import { createClient } from '@supabase/supabase-js'

// Variables cargadas desde el archivo .env.local
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Inicializa el cliente de Supabase
export const supabase = createClient(supabaseUrl, supabaseAnonKey)