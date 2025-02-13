'use client'

import { useClassList } from '@/hooks/useClassList'
import { ClassItemType } from '@/types'
import Link from 'next/link'

function ClassLists({ id, subId }: { id: string; subId?: string }) {
  const { subjectData, classData } = useClassList(id, subId)
  return (
    <div className='h-full'>
      <div className='h-navbar-height flex items-center text-3xl px-10'>
        <Link
          href='/programs/main/grade'
          replace
          className='text-skyblue font-bold pr-10'
        >
          &lt;
        </Link>
        {subjectData?.syllabus && (
          <Link href={subjectData.syllabus}>파일 다운로드하기</Link>
        )}
        <div className='font-cafe24'>{subjectData?.title}</div>
      </div>
      <div className='bg-white rounded-3xl overflow-y-auto h-[calc(100vh-2*(var(--navbar-height)))]'>
        <div className='flex flex-col overflow-y-auto gap-5 pt-5 w-full'>
          {classData.length > 0 &&
            classData?.map((classItem: ClassItemType, index: number) => (
              <div
                key={index}
                className='w-full border-b-2 px-20 pb-5 flex flex-row items-center justify-between border-paleblue'
              >
                <div className='text-2xl font-bold'>
                  {classItem.order_num}. {classItem.title}
                </div>
                <div className='text-white flex flex-row gap-10'>
                  <div className='bg-btn-red py-2 px-10 w-52 rounded-full hover:ring-2 ring-buttonred'>
                    학습지 다운
                  </div>
                  <Link href={`/class/${classItem.id}`}>
                    <div className='bg-skyblue w-52 text-center py-2 px-10 rounded-full hover:ring-2 ring-skyblue'>
                      학습하기
                    </div>
                  </Link>
                </div>
              </div>
            ))}
          {classData.length === 0 && (
            <div className='text-center text-2xl font-bold'>
              학습지가 없습니다.
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
export { ClassLists }
