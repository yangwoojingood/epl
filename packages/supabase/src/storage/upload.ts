import { SupabaseClient } from '@supabase/supabase-js'

const uploadImage = async (
  supabase: SupabaseClient,
  image: File
): Promise<string> => {
  const { data, error } = await supabase.storage
    .from('programs')
    .upload(`thumbnail/${image.name + Date.now()}`, image)
  if (error) {
    throw error
  }
  return data.path
}
export { uploadImage }
