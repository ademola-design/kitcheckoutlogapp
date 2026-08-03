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

export async function returnItem(id, { return_condition }) {
  const update = {
    status: 'available',
    borrower_name: null,
    return_date: new Date().toISOString().slice(0, 10),
    return_condition: return_condition || null,
  }

  if (return_condition) {
    update.condition_notes = return_condition
  }

  const { data, error } = await supabase.from('items').update(update).eq('id', id).select().single()

  if (error) throw error
  return data
}

export async function checkoutItem(id, { borrower_name, return_date, checkout_condition }) {
  const { data, error } = await supabase
    .from('items')
    .update({
      status: 'checked_out',
      borrower_name,
      checkout_date: new Date().toISOString().slice(0, 10),
      checkout_condition: checkout_condition || null,
      return_date,
      return_condition: null,
    })
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return data
}
