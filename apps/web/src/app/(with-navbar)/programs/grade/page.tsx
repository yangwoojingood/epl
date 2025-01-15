import { SubjectMain } from '@components/common'

export default async function Page() {
  return (
    <div className='h-full w-full bg-paleblue flex justify-center items-center text-2xl'>
      <div className='flex md:flex-row flex-col w-full px-4 md:px-8 gap-4 md:gap-12 h-[calc(100vh-var(--navbar-height)*2)] '>
        <SubjectMain />
      </div>
    </div>
  )
}
