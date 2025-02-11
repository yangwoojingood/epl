'use client'

import { useParams } from 'next/navigation'
import { useEffect, useState } from 'react'

import { createClient } from '@packages/supabase/utils/client'

interface Class {
  id: string
  name: string
  title: string
  url: string
  order_num: number
}
export default function ClassListPage() {
  const params = useParams()
  const { id } = params
  const [classes, setClasses] = useState<Class[]>([])
  useEffect(() => {
    const fetchClasses = async () => {
      const supabase = await createClient()

      if (id?.[0] === 'sub') {
        const { data, error } = await supabase
          .from('classes')
          .select('*')
          .eq('category_id', id?.[id.length - 1] || '')
        if (error) {
          console.error('Error fetching classes:', error)
        }
        console.log('data', data)
        setClasses(data || [])
      } else {
        const { data, error } = await supabase
          .from('classes')
          .select('*')
          .eq('subject_id', id?.[id.length - 1] || '')
        if (error) {
          console.error('Error fetching classes:', error)
        }
        setClasses(data || [])
      }
    }
    fetchClasses()
  }, [id])
  return (
    <div>
      ClassListPage {id}
      {classes.map((v) => (
        <div key={v.id}>{v.title}</div>
      ))}
    </div>
  )
}
