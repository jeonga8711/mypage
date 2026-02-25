'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, ChevronDown } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

const roles = [
  'Frontend Developer',
  'React Specialist',
  'Next.js Engineer',
  'UI/UX Enthusiast',
]

export function HeroSection () {
  const [displayText, setDisplayText] = useState('')
  const [roleIdx, setRoleIdx] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const currentRole = roles[roleIdx]

    const tick = () => {
      setDisplayText((prev) => {
        if (!isDeleting) {
          if (prev.length < currentRole.length) {
            return currentRole.slice(0, prev.length + 1)
          }
          timeoutRef.current = setTimeout(() => setIsDeleting(true), 1800)
          return prev
        } else {
          if (prev.length > 0) {
            return prev.slice(0, -1)
          }
          setIsDeleting(false)
          setRoleIdx((i) => (i + 1) % roles.length)
          return ''
        }
      })
    }

    timeoutRef.current = setTimeout(tick, isDeleting ? 60 : 100)
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current)
    }
  }, [displayText, isDeleting, roleIdx])

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id='hero'
      className='relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50/30 to-slate-50 dark:from-slate-950 dark:via-blue-950/20 dark:to-slate-950'
    >
      {/* 배경 장식 */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>
        <div className='absolute top-1/4 -left-20 w-72 h-72 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl' />
        <div className='absolute bottom-1/4 -right-20 w-96 h-96 bg-violet-400/10 dark:bg-violet-500/10 rounded-full blur-3xl' />
        <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/5 dark:bg-blue-400/5 rounded-full blur-3xl' />
      </div>

      {/* 격자 패턴 */}
      <div
        className='absolute inset-0 opacity-[0.02] dark:opacity-[0.04]'
        style={{
          backgroundImage:
            'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* 콘텐츠: flex-col로 세로 정렬, SCROLL 버튼까지 포함해 자연스럽게 쌓임 */}
      <div
        style={{ width: '100%', maxWidth: '52rem', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}
        className='relative flex flex-col items-center text-center pt-24 pb-10'
      >

        {/* 아바타 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className='mb-8 flex justify-center'
        >
          <div className='relative'>
            <div className='w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white text-3xl font-bold shadow-xl shadow-blue-500/25'>
              {personalInfo.name.slice(0, 1)}
            </div>
            <div className='absolute -bottom-1 -right-1 w-6 h-6 bg-emerald-400 rounded-full border-2 border-white dark:border-slate-950 flex items-center justify-center'>
              <span className='text-xs'>✓</span>
            </div>
          </div>
        </motion.div>

        {/* 이름 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className='mb-4'
        >
          <p className='text-sm font-mono text-blue-600 dark:text-blue-400 mb-2 tracking-widest uppercase'>
            안녕하세요, 저는
          </p>
          <h1 className='text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900 dark:text-white'>
            {personalInfo.name}
          </h1>
        </motion.div>

        {/* 타이핑 텍스트 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className='mb-6'
        >
          <div className='text-2xl sm:text-3xl font-mono text-blue-600 dark:text-blue-400 min-h-[2.5rem] sm:min-h-[3rem] flex items-center justify-center gap-1'>
            <span>{displayText}</span>
            <span className='w-0.5 h-7 sm:h-8 bg-blue-600 dark:bg-blue-400 animate-pulse' />
          </div>
        </motion.div>

        {/* 슬로건 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className='text-lg sm:text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10'
        >
          {personalInfo.slogan}
        </motion.p>

        {/* CTA 버튼 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className='flex flex-col sm:flex-row items-center justify-center gap-4 mb-10'
        >
          <button
            onClick={() => scrollToSection('projects')}
            className='min-w-[160px] px-10 py-4 text-base bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-full shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap'
          >
            프로젝트 보기
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className='min-w-[160px] px-10 py-4 text-base border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold rounded-full hover:border-blue-500 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap'
          >
            연락하기
          </button>
        </motion.div>

        {/* 소셜 링크 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className='flex items-center justify-center gap-4 mb-12'
        >
          <a
            href={personalInfo.github}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='GitHub'
            className='p-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors'
          >
            <Github size={20} />
          </a>
          <a
            href={personalInfo.linkedin}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='LinkedIn'
            className='p-2.5 rounded-full border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:border-slate-400 dark:hover:border-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors'
          >
            <Linkedin size={20} />
          </a>
        </motion.div>

        {/* 스크롤 유도 — absolute 제거, 일반 흐름으로 배치 */}
        <motion.button
          onClick={() => scrollToSection('about')}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className='flex flex-col items-center gap-1 text-slate-400 dark:text-slate-600 hover:text-blue-500 transition-colors pb-6'
        >
          <span className='text-xs font-mono tracking-widest'>SCROLL</span>
          <ChevronDown size={16} className='animate-bounce' />
        </motion.button>

      </div>
    </section>
  )
}
