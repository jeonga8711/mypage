'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Github, Linkedin, FileText } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

export function AboutSection () {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id='about'
      ref={ref}
      style={{ width: '100%', display: 'block' }}
      className='section-padding bg-white dark:bg-slate-950'
    >
      <div
        style={{
          width: '100%',
          maxWidth: '52rem',
          marginLeft: 'auto',
          marginRight: 'auto',
          paddingLeft: '1.5rem',
          paddingRight: '1.5rem',
        }}
      >
        {/* 섹션 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
        >
          <p className='text-sm font-mono text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-2'>
            About Me
          </p>
          <h2 className='text-4xl font-bold text-slate-900 dark:text-white'>
            소개
          </h2>
        </motion.div>

        {/* 아바타 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '1.5rem',
            marginBottom: '2.5rem',
          }}
        >
          <div style={{ position: 'relative' }}>
            <div className='w-36 h-36 rounded-2xl bg-gradient-to-br from-blue-500 via-violet-500 to-indigo-600 flex items-center justify-center text-white text-5xl font-bold shadow-2xl shadow-blue-500/20'>
              {personalInfo.name.slice(0, 1)}
            </div>
            <div className='absolute -top-3 -right-3 w-12 h-12 bg-amber-400/20 dark:bg-amber-400/10 rounded-xl -rotate-12' />
            <div className='absolute -bottom-3 -left-3 w-8 h-8 bg-emerald-400/20 dark:bg-emerald-400/10 rounded-lg rotate-12' />
          </div>

          {/* 링크 버튼 */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.75rem',
            }}
          >
            <a
              href={personalInfo.resumeUrl}
              download
              className='flex items-center gap-2 px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold rounded-xl shadow-md shadow-blue-500/20 transition-all hover:-translate-y-0.5'
            >
              <FileText size={18} />
              이력서 다운로드
            </a>
            <a
              href={personalInfo.github}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-2 px-5 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-base font-semibold rounded-xl hover:border-slate-500 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all hover:-translate-y-0.5'
            >
              <Github size={18} />
              GitHub
            </a>
            <a
              href={personalInfo.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              className='flex items-center gap-2 px-5 py-3 border-2 border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-300 text-base font-semibold rounded-xl hover:border-slate-500 dark:hover:border-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all hover:-translate-y-0.5'
            >
              <Linkedin size={18} />
              LinkedIn
            </a>
          </div>
        </motion.div>

        {/* 소개 텍스트 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ textAlign: 'center' }}
        >
          <div style={{ marginBottom: '2rem' }}>
            {personalInfo.bio.map((paragraph, idx) => (
              <p
                key={idx}
                className='text-slate-600 dark:text-slate-400 leading-relaxed text-[15px]'
                style={{ marginBottom: '0.75rem' }}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* 핵심 역량 카드 */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '0.75rem',
              maxWidth: '36rem',
              marginLeft: 'auto',
              marginRight: 'auto',
            }}
          >
            {personalInfo.strengths.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.3 + idx * 0.1 }}
                className='p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 transition-colors'
                style={{ textAlign: 'center' }}
              >
                <div style={{ fontSize: '2rem', marginBottom: '0.75rem' }}>{item.icon}</div>
                <div className='font-bold text-base text-slate-900 dark:text-white' style={{ marginBottom: '0.375rem' }}>
                  {item.title}
                </div>
                <div className='text-sm text-slate-500 dark:text-slate-500'>
                  {item.desc}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
