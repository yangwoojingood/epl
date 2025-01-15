import { supabase } from '@/lib/supabase'
import { SubjectType } from '@/types'

/**
 * @param table 테이블 이름
 * @returns 테이블 데이터
 */
const getDataFromTable = async (table: string): Promise<SubjectType[]> => {
  const { data, error } = await supabase.from(table).select('*')
  if (error) {
    throw error
  }
  return data as SubjectType[]
}

/**
 * @param storageName 스토리지 이름
 * @param imgSrc 이미지 이름
 * @returns 이미지 주소
 */
const getImageUrl = async (
  storageName: string,
  imgSrc: string
): Promise<string> => {
  const { data } = await supabase.storage
    .from(storageName)
    .getPublicUrl(`thumbnail/${imgSrc}`)

  return data.publicUrl
}

export { getDataFromTable, getImageUrl }
