import { GradeCategoriesType } from '@types'
import { gradeCategories } from '@constants'
import { ChevronRight } from 'lucide-react'

interface SubjectFilterProps {
  category: GradeCategoriesType
  handleFilterSubject: (category: GradeCategoriesType) => void
}
function SubjectFilter({ category, handleFilterSubject }: SubjectFilterProps) {
  return (
    <div className='w-full font-cafe24 text-lg whitespace-nowrap md:text-2xl items bg-skyblue overflow-hidden  h-full rounded-2xl'>
      <div className='overflow-x-auto w-full flex flex-row md:flex-col'>
        {gradeCategories.map((item, index) => (
          <button
            key={index}
            className={`w-full md:p-4 border-b-2 items-center flex justify-between ${
              item === category
                ? 'bg-white text-skyblue'
                : 'bg-skyblue text-white'
            }`}
            onClick={() => handleFilterSubject(item)}
          >
            <span className='pl-4'>{item}</span>
            {item === category && <ChevronRight size={24} />}
          </button>
        ))}
      </div>
    </div>
  )
}
export { SubjectFilter }
