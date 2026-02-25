import { Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo } from '@/data/portfolio'

export function Footer () {
  return (
    <footer className='border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8'>
      <div style={{ width: '100%', maxWidth: '52rem', marginLeft: 'auto', marginRight: 'auto', paddingLeft: '1.5rem', paddingRight: '1.5rem' }}>
        <div className='flex flex-col sm:flex-row items-center justify-between gap-4'>
          <p className='text-sm text-slate-500 dark:text-slate-400 font-mono'>
            © {new Date().getFullYear()} {personalInfo.name}. Built with Next.js & Tailwind CSS.
          </p>
          <div className='flex items-center gap-3'>
            <a
              href={`mailto:${personalInfo.email}`}
              aria-label='이메일'
              className='p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors'
            >
              <Mail size={16} />
            </a>
            <a
              href={personalInfo.github}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='GitHub'
              className='p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors'
            >
              <Github size={16} />
            </a>
            <a
              href={personalInfo.linkedin}
              target='_blank'
              rel='noopener noreferrer'
              aria-label='LinkedIn'
              className='p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 transition-colors'
            >
              <Linkedin size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
