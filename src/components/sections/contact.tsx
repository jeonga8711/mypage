'use client'

import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Mail, Github, Linkedin, Send, CheckCircle, XCircle } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

const contactSchema = z.object({
  name: z.string().min(2, '이름을 2자 이상 입력해주세요'),
  email: z.string().email('유효한 이메일 주소를 입력해주세요'),
  type: z.enum(['inquiry', 'project', 'job', 'other'], {
    error: '문의 유형을 선택해주세요',
  }),
  message: z.string().min(10, '메시지를 10자 이상 입력해주세요'),
})

type ContactFormData = z.infer<typeof contactSchema>

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

export function ContactSection () {
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>('idle')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  })

  const onSubmit = async (data: ContactFormData) => {
    setSubmitStatus('loading')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error()
      setSubmitStatus('success')
      reset()
      setTimeout(() => setSubmitStatus('idle'), 5000)
    } catch {
      setSubmitStatus('error')
      setTimeout(() => setSubmitStatus('idle'), 4000)
    }
  }

  return (
    <section
      id='contact'
      ref={ref}
      style={{ width: '100%', display: 'block' }}
      className='section-padding bg-white dark:bg-slate-950'
    >
      <div style={{ width: '100%', maxWidth: '52rem', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className='mb-12 text-center'
        >
          <p className='text-sm font-mono text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-2'>
            Get In Touch
          </p>
          <h2 className='text-4xl font-bold text-slate-900 dark:text-white mb-4'>
            연락하기
          </h2>
          <p className='text-slate-600 dark:text-slate-400 max-w-xl mx-auto text-sm leading-relaxed'>
            프로젝트 제안, 채용 문의, 또는 단순한 안부 인사도 환영합니다.
            빠르게 답변 드리겠습니다.
          </p>
        </motion.div>

        <div className='grid lg:grid-cols-2 gap-10 max-w-4xl mx-auto'>
          {/* 왼쪽: 소셜 링크 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className='space-y-4'
          >
            <div className='p-6 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800'>
              <h3 className='font-bold text-slate-900 dark:text-white mb-5 text-base'>
                직접 연락
              </h3>
              <div className='space-y-4'>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className='flex items-center gap-4 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group'
                >
                  <div className='w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0'>
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className='text-xs text-slate-400 dark:text-slate-500 mb-0.5'>이메일</p>
                    <p className='text-base font-medium text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400'>
                      {personalInfo.email}
                    </p>
                  </div>
                </a>
                <a
                  href={personalInfo.github}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-4 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors group'
                >
                  <div className='w-12 h-12 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center flex-shrink-0'>
                    <Github size={20} />
                  </div>
                  <div>
                    <p className='text-xs text-slate-400 dark:text-slate-500 mb-0.5'>GitHub</p>
                    <p className='text-base font-medium text-slate-800 dark:text-slate-200'>
                      @parkjeonga
                    </p>
                  </div>
                </a>
                <a
                  href={personalInfo.linkedin}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-4 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors group'
                >
                  <div className='w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0'>
                    <Linkedin size={20} />
                  </div>
                  <div>
                    <p className='text-xs text-slate-400 dark:text-slate-500 mb-0.5'>LinkedIn</p>
                    <p className='text-base font-medium text-slate-800 dark:text-slate-200'>
                      박정아
                    </p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* 오른쪽: 문의 폼 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className=''
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className='space-y-4'
              noValidate
            >
              <div className='grid sm:grid-cols-2 gap-5'>
                <div>
                  <label className='block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2'>
                    이름 <span className='text-red-500'>*</span>
                  </label>
                  <input
                    {...register('name')}
                    type='text'
                    placeholder='홍길동'
                    className={`w-full px-4 py-3 text-base bg-white dark:bg-slate-900 border-2 rounded-xl outline-none transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white ${
                      errors.name
                        ? 'border-red-400 dark:border-red-600 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-500'
                    }`}
                  />
                  {errors.name && (
                    <p className='mt-1.5 text-sm text-red-500'>{errors.name.message}</p>
                  )}
                </div>
                <div>
                  <label className='block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2'>
                    이메일 <span className='text-red-500'>*</span>
                  </label>
                  <input
                    {...register('email')}
                    type='email'
                    placeholder='hong@example.com'
                    className={`w-full px-4 py-3 text-base bg-white dark:bg-slate-900 border-2 rounded-xl outline-none transition-colors placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white ${
                      errors.email
                        ? 'border-red-400 dark:border-red-600 focus:border-red-500'
                        : 'border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-500'
                    }`}
                  />
                  {errors.email && (
                    <p className='mt-1.5 text-sm text-red-500'>{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className='block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2'>
                  문의 유형 <span className='text-red-500'>*</span>
                </label>
                <select
                  {...register('type')}
                  className={`w-full px-4 py-3 text-base bg-white dark:bg-slate-900 border-2 rounded-xl outline-none transition-colors text-slate-900 dark:text-white ${
                    errors.type
                      ? 'border-red-400 dark:border-red-600 focus:border-red-500'
                      : 'border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-500'
                  }`}
                >
                  <option value=''>문의 유형 선택</option>
                  <option value='job'>채용 문의</option>
                  <option value='project'>프로젝트 제안</option>
                  <option value='inquiry'>기술 문의</option>
                  <option value='other'>기타</option>
                </select>
                {errors.type && (
                  <p className='mt-1.5 text-sm text-red-500'>{errors.type.message}</p>
                )}
              </div>

              <div>
                <label className='block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2'>
                  메시지 <span className='text-red-500'>*</span>
                </label>
                <textarea
                  {...register('message')}
                  rows={6}
                  placeholder='안녕하세요! 문의 내용을 자유롭게 작성해주세요.'
                  className={`w-full px-4 py-3 text-base bg-white dark:bg-slate-900 border-2 rounded-xl outline-none transition-colors resize-none placeholder:text-slate-400 dark:placeholder:text-slate-600 text-slate-900 dark:text-white ${
                    errors.message
                      ? 'border-red-400 dark:border-red-600 focus:border-red-500'
                      : 'border-slate-200 dark:border-slate-700 focus:border-blue-500 dark:focus:border-blue-500'
                  }`}
                />
                {errors.message && (
                  <p className='mt-1.5 text-sm text-red-500'>{errors.message.message}</p>
                )}
              </div>

              {/* 제출 버튼 */}
              <button
                type='submit'
                disabled={submitStatus === 'loading'}
                className='w-full flex items-center justify-center gap-2 px-6 py-4 text-base bg-blue-600 hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold rounded-xl shadow-md shadow-blue-500/20 transition-all duration-200'
              >
                {submitStatus === 'loading' ? (
                  <>
                    <div className='w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin' />
                    전송 중...
                  </>
                ) : (
                  <>
                    <Send size={18} />
                    메시지 전송
                  </>
                )}
              </button>

              {/* 토스트 알림 */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className='flex items-center gap-2 p-3 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-lg text-emerald-700 dark:text-emerald-400 text-sm'
                >
                  <CheckCircle size={16} />
                  메시지가 성공적으로 전송되었습니다. 빠르게 답변 드리겠습니다!
                </motion.div>
              )}
              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className='flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg text-red-700 dark:text-red-400 text-sm'
                >
                  <XCircle size={16} />
                  전송에 실패했습니다. 이메일로 직접 연락해주세요.
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
