'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Github, ExternalLink, X, Calendar, Users } from 'lucide-react'
import { projects } from '@/data/portfolio'
import type { Project, ProjectCategory } from '@/data/portfolio'

const filterTabs: { key: ProjectCategory; label: string }[] = [
  { key: 'all', label: '전체' },
  { key: 'personal', label: '개인' },
  { key: 'team', label: '팀' },
  { key: 'freelance', label: '외주' },
]

function ProjectModal ({
  project,
  onClose,
}: {
  project: Project
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm'
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className='relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl'
        >
          {/* 헤더 그라디언트 */}
          <div className={`h-2 rounded-t-2xl bg-gradient-to-r ${project.color}`} />

          <div className='p-6 sm:p-8'>
            <div className='flex items-start justify-between mb-6'>
              <div>
                <h3 className='text-2xl font-bold text-slate-900 dark:text-white mb-1'>
                  {project.title}
                </h3>
                <p className='text-slate-500 dark:text-slate-400 text-sm'>
                  {project.summary}
                </p>
              </div>
              <button
                onClick={onClose}
                className='p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors flex-shrink-0 ml-4'
              >
                <X size={20} />
              </button>
            </div>

            {/* 메타 정보 */}
            <div className='flex flex-wrap gap-4 mb-6 text-sm'>
              <div className='flex items-center gap-1.5 text-slate-500 dark:text-slate-400'>
                <Calendar size={14} />
                <span>{project.period}</span>
              </div>
              <div className='flex items-center gap-1.5 text-slate-500 dark:text-slate-400'>
                <Users size={14} />
                <span>{project.contribution}</span>
              </div>
            </div>

            {/* 설명 */}
            <p className='text-slate-600 dark:text-slate-400 leading-relaxed mb-6 text-sm'>
              {project.description}
            </p>

            {/* 주요 기능 */}
            <div className='mb-6'>
              <h4 className='font-semibold text-slate-900 dark:text-white mb-3 text-sm uppercase tracking-wide'>
                주요 기능
              </h4>
              <ul className='space-y-2'>
                {project.features.map((feature, idx) => (
                  <li key={idx} className='flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400'>
                    <span className='text-blue-500 mt-0.5 flex-shrink-0'>▸</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            {/* 성과 */}
            <div className='p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 mb-6'>
              <h4 className='font-semibold text-emerald-800 dark:text-emerald-400 text-xs uppercase tracking-wide mb-1'>
                📈 성과 / 결과
              </h4>
              <p className='text-emerald-700 dark:text-emerald-300 text-sm'>{project.outcome}</p>
            </div>

            {/* 기술 태그 */}
            <div className='flex flex-wrap gap-2 mb-6'>
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className='px-2.5 py-1 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs rounded-md font-mono'
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* 링크 버튼 */}
            <div className='flex gap-3'>
              {project.githubUrl ? (
                <a
                  href={project.githubUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 px-4 py-2.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-medium rounded-lg hover:opacity-90 transition-opacity'
                >
                  <Github size={16} />
                  GitHub
                </a>
              ) : (
                <button
                  disabled
                  className='flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-400 text-sm font-medium rounded-lg cursor-not-allowed'
                >
                  <Github size={16} />
                  비공개
                </button>
              )}
              {project.demoUrl ? (
                <a
                  href={project.demoUrl}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors'
                >
                  <ExternalLink size={16} />
                  라이브 데모
                </a>
              ) : (
                <button
                  disabled
                  className='flex items-center gap-2 px-4 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-400 text-sm font-medium rounded-lg cursor-not-allowed'
                >
                  <ExternalLink size={16} />
                  데모 없음
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

function ProjectCard ({ project, onClick }: { project: Project; onClick: () => void }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className='group relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden hover:shadow-xl hover:shadow-slate-200/50 dark:hover:shadow-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 cursor-pointer'
    >
      {/* 상단 그라디언트 바 */}
      <div className={`h-2 bg-gradient-to-r ${project.color}`} />

      {/* 썸네일 영역 */}
      <div className={`h-40 bg-gradient-to-br ${project.color} opacity-10 dark:opacity-20 group-hover:opacity-20 dark:group-hover:opacity-30 transition-opacity`} />
      <div className={`absolute top-2 left-0 right-0 h-40 bg-gradient-to-br ${project.color} opacity-5 flex items-center justify-center`}>
        <span className='text-6xl opacity-30'>
          {project.category === 'personal' ? '👤' : project.category === 'team' ? '👥' : '💼'}
        </span>
      </div>

      <div className='p-6'>
        <div className='flex items-start justify-between mb-3'>
          <h3 className='font-bold text-lg text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors'>
            {project.title}
          </h3>
          <span className='text-sm text-slate-400 dark:text-slate-500 font-mono flex-shrink-0 ml-2'>
            {project.period.split(' ~ ')[0]}
          </span>
        </div>

        <p className='text-base text-slate-600 dark:text-slate-400 mb-5 line-clamp-2 leading-relaxed'>
          {project.summary}
        </p>

        {/* 태그 */}
        <div className='flex flex-wrap gap-2 mb-5'>
          {project.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className='px-3 py-1 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm rounded-lg font-mono'
            >
              {tag}
            </span>
          ))}
          {project.tags.length > 3 && (
            <span className='px-2 py-1 text-slate-400 text-sm'>
              +{project.tags.length - 3}
            </span>
          )}
        </div>

        {/* 링크 */}
        <div className='flex items-center gap-4 text-slate-400'>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target='_blank'
              rel='noopener noreferrer'
              onClick={(e) => e.stopPropagation()}
              className='hover:text-slate-700 dark:hover:text-slate-200 transition-colors'
            >
              <Github size={18} />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target='_blank'
              rel='noopener noreferrer'
              onClick={(e) => e.stopPropagation()}
              className='hover:text-slate-700 dark:hover:text-slate-200 transition-colors'
            >
              <ExternalLink size={18} />
            </a>
          )}
          <span className='ml-auto text-sm text-blue-500 dark:text-blue-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity'>
            상세 보기 →
          </span>
        </div>
      </div>
    </motion.div>
  )
}

export function ProjectsSection () {
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const filtered =
    activeFilter === 'all'
      ? projects
      : projects.filter((p) => p.category === activeFilter)

  return (
    <section
      id='projects'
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
            Portfolio
          </p>
          <h2 className='text-4xl font-bold text-slate-900 dark:text-white'>
            프로젝트
          </h2>
        </motion.div>

        {/* 필터 탭 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className='flex justify-center gap-2 mb-10 flex-wrap'
        >
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === tab.key
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600'
              }`}
            >
              {tab.label}
              <span className='ml-1.5 text-xs opacity-70'>
                {tab.key === 'all' ? projects.length : projects.filter((p) => p.category === tab.key).length}
              </span>
            </button>
          ))}
        </motion.div>

        {/* 프로젝트 그리드 */}
        <motion.div
          layout
          className='grid md:grid-cols-2 lg:grid-cols-2 gap-6'
        >
          <AnimatePresence mode='popLayout'>
            {filtered.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={() => setSelectedProject(project)}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* 모달 */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  )
}
