'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronDown, Briefcase, GraduationCap, Award } from 'lucide-react'
import { careers, educations, certificates } from '@/data/portfolio'

export function CareerSection () {
  const [isEduOpen, setIsEduOpen] = useState(false)
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id='career'
      ref={ref}
      style={{ width: '100%', display: 'block' }}
      className='section-padding bg-slate-50/50 dark:bg-slate-900/50'
    >
      <div style={{ width: '100%', maxWidth: '52rem', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>

        {/* 섹션 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='mb-16 text-center'
        >
          <p className='text-sm font-mono text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-2'>
            Experience
          </p>
          <h2 className='text-4xl font-bold text-slate-900 dark:text-white'>
            경력
          </h2>
        </motion.div>

        {/* 타임라인 */}
        <div className='relative'>
          {/* 세로 선 — 아이콘 원 중앙(left: 24px)에 맞춤 */}
          <div className='absolute top-0 bottom-0 bg-slate-200 dark:bg-slate-700'
            style={{ left: '24px', width: '2px' }}
          />

          <div className='space-y-10'>
            {careers.map((career, idx) => (
              <motion.div
                key={career.id}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: idx * 0.15 }}
                className='relative'
                style={{ paddingLeft: '5rem' }}  /* 아이콘(48px) + 여백(32px) = 80px */
              >
                {/* 아이콘 원 — 세로 선 중앙에 정렬 */}
                <div
                  className={`absolute flex items-center justify-center rounded-full border-2 shadow-sm ${
                    career.current
                      ? 'bg-blue-600 border-blue-600 text-white'
                      : 'bg-white dark:bg-slate-900 border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400'
                  }`}
                  style={{
                    left: 0,
                    top: '1rem',
                    width: '48px',
                    height: '48px',
                  }}
                >
                  <Briefcase size={20} />
                </div>

                {/* 카드 */}
                <div className='bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm'
                  style={{ padding: '1.5rem' }}
                >
                  <div className='flex flex-wrap items-start justify-between gap-2 mb-2'>
                    <h3 className='font-bold text-lg text-slate-900 dark:text-white'>
                      {career.company}
                    </h3>
                    {career.current && (
                      <span className='px-3 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-400 text-xs font-semibold rounded-full'>
                        재직 중
                      </span>
                    )}
                  </div>
                  <div className='flex flex-wrap items-center gap-3 mb-5'>
                    <span className='text-blue-600 dark:text-blue-400 font-medium text-sm'>
                      {career.role}
                    </span>
                    <span className='text-slate-400 text-sm font-mono'>
                      {career.period}
                    </span>
                  </div>
                  <ul className='space-y-3'>
                    {career.tasks.map((task, i) => (
                      <li
                        key={i}
                        className='flex items-start gap-2.5 text-sm text-slate-600 dark:text-slate-400 leading-relaxed'
                      >
                        <span className='text-blue-500 mt-0.5 flex-shrink-0 font-bold'>▸</span>
                        {task}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 학력/자격증 토글 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className='mt-12'
        >
          <button
            onClick={() => setIsEduOpen(!isEduOpen)}
            className='w-full flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl hover:border-blue-300 dark:hover:border-blue-700 transition-colors'
            style={{ padding: '1.25rem 1.5rem' }}
          >
            <span className='font-semibold text-base text-slate-900 dark:text-white flex items-center gap-2'>
              <GraduationCap size={20} className='text-blue-500' />
              학력 및 자격증
            </span>
            <ChevronDown
              size={20}
              className={`text-slate-400 transition-transform duration-200 ${isEduOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isEduOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className='mt-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden'
            >
              {/* 학력 */}
              <div className='border-b border-slate-100 dark:border-slate-800' style={{ padding: '1.5rem' }}>
                <h4 className='text-xs font-semibold text-slate-500 uppercase tracking-wide mb-4 flex items-center gap-1.5'>
                  <GraduationCap size={14} />
                  학력
                </h4>
                {educations.map((edu, idx) => (
                  <div key={idx} className='flex flex-wrap items-center justify-between'>
                    <div>
                      <p className='font-semibold text-slate-900 dark:text-white text-base'>
                        {edu.school} · {edu.major}
                      </p>
                      <p className='text-slate-500 dark:text-slate-400 text-sm mt-1'>
                        {edu.degree} | {edu.period}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* 자격증 */}
              <div style={{ padding: '1.5rem' }}>
                <h4 className='text-xs font-semibold text-slate-500 uppercase tracking-wide mb-4 flex items-center gap-1.5'>
                  <Award size={14} />
                  자격증 · 수료
                </h4>
                <div className='space-y-4'>
                  {certificates.map((cert, idx) => (
                    <div key={idx} className='flex items-center justify-between'>
                      <div>
                        <p className='font-semibold text-slate-900 dark:text-white text-base'>
                          {cert.name}
                        </p>
                        <p className='text-slate-500 dark:text-slate-400 text-sm mt-0.5'>
                          {cert.issuer}
                        </p>
                      </div>
                      <span className='text-sm font-mono text-slate-400'>{cert.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </motion.div>

      </div>
    </section>
  )
}
