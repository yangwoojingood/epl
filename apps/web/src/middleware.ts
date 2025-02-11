// middleware.ts
import { type NextRequest, NextResponse } from 'next/server'

import { createClient } from '@packages/supabase/utils/server'

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({
    request: {
      headers: request.headers
    }
  })

  const supabase = await createClient()
  const {
    data: { user }
  } = await supabase.auth.getUser()
  const userRole = await supabase
    .from('User')
    .select('role')
    .eq('email', user?.email)
    .single()

  console.log('userRole', userRole)

  // 1. 로그인 체크
  console.log('request.nextUrl.pathname', request.nextUrl.pathname)

  if (request.nextUrl.pathname.startsWith('/api/auth')) {
    return response
  }

  if (
    !user &&
    request.nextUrl.pathname !== '/' &&
    !request.nextUrl.pathname.startsWith('/auth') &&
    !request.nextUrl.pathname.startsWith('/programs')
  ) {
    console.log('미들웨어 실행2')
    const redirectUrl = new URL('/', request.url)

    return NextResponse.redirect(redirectUrl)
  }

  // 2. 이미 로그인한 사용자의 로그인/회원가입 페이지 접근 방지
  if (
    user &&
    (request.nextUrl.pathname === '/login' ||
      request.nextUrl.pathname === '/signup')
  ) {
    const redirectUrl = new URL('/', request.url)
    return NextResponse.redirect(redirectUrl)
  }

  if (user) {
    // User 테이블에서 permissions 가져오기
    const { data: userData } = await supabase
      .from('User')
      .select('permissions')
      .eq('email', user.email)
      .single()

    console.log('userData', userData)

    const userPermissions = userData?.permissions || []

    // 현재 경로에 필요한 권한 확인
    //classes/[permissions]/~~ 야
    if (request.nextUrl.pathname.startsWith('/classes')) {
      console.log(request.nextUrl.pathname.split('/'))
      const requiredPermission = request.nextUrl.pathname.split('/')[2]
      if (requiredPermission && !userPermissions.includes(requiredPermission)) {
        const redirectUrl = new URL('/', request.url)

        return NextResponse.redirect(redirectUrl)
      }
      // 권한이 필요한 경로인데 해당 권한이 없는 경우
    }
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'
  ]
}
