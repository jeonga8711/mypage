import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: '박정아 | Frontend Developer',
  description:
    '기업 성장을 코드로 만드는 프론트엔드 개발자 박정아의 포트폴리오입니다.',
  keywords: ['Frontend Developer', 'React', 'Next.js', 'TypeScript', '포트폴리오'],
  authors: [{ name: '박정아' }],
  openGraph: {
    type: 'website',
    locale: 'ko_KR',
    title: '박정아 | Frontend Developer',
    description: '기업 성장을 코드로 만드는 프론트엔드 개발자 포트폴리오',
    siteName: '박정아 Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: '박정아 | Frontend Developer',
    description: '기업 성장을 코드로 만드는 프론트엔드 개발자 포트폴리오',
  },
}

export default function RootLayout ({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang='ko' suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute='class'
          defaultTheme='system'
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
