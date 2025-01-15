import { LogOutButton } from '@/components/common'
import Image from 'next/image'
import Link from 'next/link'

import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@packages/ui/components/dropdown-menu'

function NavigationBar() {
  // const session = await getServerSession();
  return (
    <nav className='h-navbar-height shrink-0 grid grid-cols-3 bg-background space-between items-center justify-center drop-shadow-lg'>
      <div></div>
      <div className='max-h-full flex items-center justify-center'>
        <Link href='/'>
          <Image src='/assets/images/logo_blue.png' alt='Logo' width={135} height={72} />
        </Link>
      </div>
      <div className='flex space-x-4 max-h-full justify-end items-center mx-4'>
        <Link href='#'>
          <Image src='/assets/icons/bell.svg' alt='Notifications' width={52} height={52} className='object-contain w-12 h-12' />
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Image
              src='/assets/icons/mypage.svg'
              alt='My Page'
              width={52}
              height={52}
              className='object-contain'
              style={{ filter: 'brightness(0) invert(1)' }} // 흰색으로 변경
            />
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuItem>
              <Link href='#'>
                <Image src='/assets/images/mypage.png' alt='My Page' width={52} height={52} className='object-contain' />
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </nav>
  )
}

export { NavigationBar }
