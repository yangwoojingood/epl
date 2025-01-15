import { NavigationBar } from '@components/ui'

export default function RootLayout({
  children
}: {
  children: React.ReactNode
  modal: React.ReactNode
}) {
  return (
    <div className='relative h-screen flex flex-col w-full'>
      <NavigationBar />
      <div className=' flex-1 shrink-0'>{children}</div>
    </div>
  )
}
