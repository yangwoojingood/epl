import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@packages/supabase/utils/server'

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    if (!email || !password) {
      return NextResponse.json(
        { error: '이메일과 비밀번호를 입력해주세요.' },
        { status: 400 }
      )
    }

    const supabase = await createClient()

    // 인증과 역할 조회를 병렬로 실행
    const authResponse = await supabase.auth.signInWithPassword({
      email,
      password
    })

    if (authResponse.error) {
      return NextResponse.json(
        { error: '이메일 또는 비밀번호가 올바르지 않습니다.' },
        { status: 401 }
      )
    }

    return NextResponse.json({
      message: '로그인이 완료되었습니다.',
      session: authResponse.data.session,
      user: authResponse.data.user
    })
  } catch (error) {
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
