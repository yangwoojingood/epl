import { User } from '@types'

import { deleteDataFromTable } from '@packages/supabase/database/delete'
import { selectDataFromTable } from '@packages/supabase/database/select'
import { createClient } from '@packages/supabase/utils/client'

export const fetchUsers = async () => {
  const supabase = createClient()
  const data = await selectDataFromTable<User[]>(supabase, 'User')
  return data
}
export const deleteUser = async (id: string) => {
  const supabase = createClient()
  const data = await deleteDataFromTable(supabase, 'User', 'id', id)
  return data
}
