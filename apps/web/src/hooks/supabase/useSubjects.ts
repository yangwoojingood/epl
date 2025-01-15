import { supabase } from '@/lib/supabase'
import { GradeCategoriesType, SubjectType } from '@/types/programs/grade'
import { filterSubject, getDataFromTable, getImageUrl } from '@/utils'
import { useCallback, useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'

function useSubjects() {
  const subjectRef = useRef<SubjectType[]>([])
  const [filteredSubjects, setFilteredSubjects] = useState<SubjectType[]>([])
  const [category, setCategory] = useState<GradeCategoriesType>('전체')
  const [isLoading, setIsLoading] = useState(true)

  const handleFilterSubject = useCallback(
    (category: GradeCategoriesType) => {
      setCategory(category)
      const filtered = filterSubject(subjectRef.current, category)
      setFilteredSubjects(filtered)
    },
    [subjectRef]
  )
  const handleSearchSubject = useCallback(
    (search: string) => {
      const filtered = subjectRef.current.filter((subject) =>
        subject.title.includes(search)
      )
      setFilteredSubjects(filtered)
    },
    [subjectRef]
  )

  useEffect(() => {
    const fetchSubjects = async () => {
      try {
        setIsLoading(true)
        const data = await getDataFromTable('subjects')
        if (data) {
          const subjectsWithImages: SubjectType[] = await Promise.all(
            data.map(async (subject) => ({
              ...subject,
              imageUrl: await getImageUrl('programs', subject.imgSrc)
            }))
          )
          subjectRef.current = subjectsWithImages
          setFilteredSubjects(subjectsWithImages)
          toast.success('데이터를 불러오는데 성공했습니다.')
        }
      } catch (error) {
        toast.error('데이터를 불러오는데 실패했습니다.')
        console.error('Error fetching subjects:', error)
      } finally {
        setIsLoading(false)
      }
    }
    fetchSubjects()
  }, [])

  return {
    handleSearchSubject,
    filteredSubjects,
    category,
    setCategory,
    handleFilterSubject,
    isLoading
  }
}

export { useSubjects }
