import { Metadata } from 'next'

import { NavigationBar } from '@components/ui'

export const metadata: Metadata = {
  title: '코끼리가그랬어 놀봄교실',
  icons: {
    icon: '/favicon.svg'
  }
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <div className='relative h-screen flex flex-col w-full'>
      <NavigationBar />
      <div className='flex-1 shrink-0'>{children}</div>
    </div>
  )
}
