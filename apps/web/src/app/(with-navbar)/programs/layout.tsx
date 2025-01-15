import React from 'react'

import { ProgramNavigationBar } from '@components/ui'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className='h-full w-full flex flex-col'>
      <ProgramNavigationBar />
      <main className='flex-1 w-full'>{children}</main>
    </div>
  )
}

export default Layout
