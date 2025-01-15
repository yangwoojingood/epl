'use client'

import { useState } from 'react'

import { LoginModal } from '@components/common'

export function LoginButton() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false)

  return (
    <nav>
      <button onClick={() => setIsLoginModalOpen(true)}>로그인</button>

      <LoginModal
        isOpen={isLoginModalOpen}
        handleClose={() => setIsLoginModalOpen(false)}
      />
    </nav>
  )
}
