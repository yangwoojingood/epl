'use server'

import { LoginModal } from '@/components'

export default async function Page() {
  return (
    <div className='flex flex-col items-center h-screen'>
      <LoginModal isOpen={true} />
    </div>
  )
}
