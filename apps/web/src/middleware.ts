import { createServerClient } from '@supabase/ssr'
import { type NextRequest, NextResponse } from 'next/server'

// 공개 경로 상수 정의
const PUBLIC_PATHS = ['/', '/auth', '/programs', '/api/auth']

export async function middleware(request: NextRequest) {
  if (PUBLIC_PATHS.some((path) => request.nextUrl.pathname.startsWith(path))) {
    return NextResponse.next({
      request: { headers: request.headers }
    })
  }
  let supabaseResponse = NextResponse.next({
    request
  })
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            request.cookies.set(name, value)
          )
          supabaseResponse = NextResponse.next({
            request
          })
          cookiesToSet.forEach(({ name, value, options }) =>
            supabaseResponse.cookies.set(name, value, options)
          )
        }
      }
    }
  )
  const {
    data: { user }
  } = await supabase.auth.getUser()

  // 비로그인 사용자 처리
  if (!user) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // 로그인/회원가입 페이지 접근 방지
  if (['/login', '/signup'].includes(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // classes 경로 권한 체크
  if (request.nextUrl.pathname.startsWith('/classes')) {
    const requiredPermission = request.nextUrl.pathname.split('/')[2]
    const { data } = await supabase
      .from('User')
      .select('id')
      .eq('email', user.email)
      .contains('permissions', [requiredPermission])
      .single()

    if (!data) {
      const redirectUrl = new URL('/', request.url)
      redirectUrl.searchParams.set('status', '403')
      return NextResponse.redirect(redirectUrl)
    }
  }

  return NextResponse.next({
    request: { headers: request.headers }
  })
}
