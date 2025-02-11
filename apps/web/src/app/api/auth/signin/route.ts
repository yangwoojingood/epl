import { User } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

import { createClient } from '@packages/supabase/utils/server'

export async function POST(request: NextRequest): Promise<
  | NextResponse<{
      error: string
    }>
  | NextResponse<{
      message: string
      user: User | null
    }>
> {
  try {
    const { email, password } = await request.json()
    if (!email || !password) {
      return NextResponse.json(
        { error: '이메일과 비밀번호를 입력해주세요.' },
        { status: 400 }
      )
    }

    const supabase = await createClient()
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    })

    const userRole = await supabase
      .from('User')
      .select('role')
      .eq('email', email)
      .single()

    console.log('userRole\n\n\n\n', userRole)

    if (error) {
      console.error('Signin error:', error)
      return NextResponse.json(
        { error: '이메일 또는 비밀번호가 올바르지 않습니다.' },
        { status: 401 }
      )
    }

    if (userRole.data?.role !== 'admin') {
      return NextResponse.json({ error: '어드민이 아닙니다.' }, { status: 402 })
    }

    console.log('a', data)
    return NextResponse.json({
      message: '로그인이 완료되었습니다.',
      session: data.session,
      user: data.user
    })
  } catch (error) {
    console.error('Unexpected error:', error)
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}
