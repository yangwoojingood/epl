'use client'

import { signOut } from 'next-auth/react'

export function LogOutButton() {
  return (
    <button
      className='text-red-500 hover:text-red-700 cursor-pointer'
      onClick={() => signOut()}
    >
      로그아웃
    </button>
  )
}
