import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  type: z.enum(['inquiry', 'project', 'job', 'other']),
  message: z.string().min(10),
})

const typeLabels: Record<string, string> = {
  inquiry: '기술 문의',
  project: '프로젝트 제안',
  job: '채용 문의',
  other: '기타',
}

export async function POST (req: NextRequest) {
  try {
    const body = await req.json()
    const data = contactSchema.parse(body)

    const apiKey = process.env.RESEND_API_KEY
    const contactEmail = process.env.CONTACT_EMAIL

    if (!apiKey || !contactEmail) {
      // 환경변수 미설정 시 개발 환경에서 성공 응답 반환
      console.log('[Contact Form]', {
        from: `${data.name} <${data.email}>`,
        type: typeLabels[data.type],
        message: data.message,
      })
      return NextResponse.json({ success: true })
    }

    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'Portfolio Contact <onboarding@resend.dev>',
        to: [contactEmail],
        subject: `[포트폴리오] ${typeLabels[data.type]} - ${data.name}`,
        html: `
          <h2>새 문의가 도착했습니다</h2>
          <table>
            <tr><td><strong>이름</strong></td><td>${data.name}</td></tr>
            <tr><td><strong>이메일</strong></td><td>${data.email}</td></tr>
            <tr><td><strong>문의 유형</strong></td><td>${typeLabels[data.type]}</td></tr>
          </table>
          <h3>메시지</h3>
          <p>${data.message.replace(/\n/g, '<br>')}</p>
        `,
      }),
    })

    if (!res.ok) {
      const error = await res.json()
      console.error('[Resend Error]', error)
      return NextResponse.json({ error: '이메일 발송 실패' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    if (err instanceof z.ZodError) {
      return NextResponse.json({ error: '입력값이 올바르지 않습니다' }, { status: 400 })
    }
    console.error('[Contact API Error]', err)
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 })
  }
}
