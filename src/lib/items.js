import { supabase } from './supabaseClient'

export async function fetchItems() {
  const { data, error } = await supabase
    .from('items')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function createItem({ item_name, category, condition_notes }) {
  const { data, error } = await supabase
    .from('items')
    .insert([{ item_name, category, condition_notes }])
    .select()
    .single()

  if (error) throw error
  return data
}
