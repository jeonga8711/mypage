'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { skillCategories } from '@/data/portfolio'
import type { Skill } from '@/data/portfolio'

const CONTAINER_STYLE: React.CSSProperties = {
  width: '100%',
  maxWidth: '52rem',
  marginLeft: 'auto',
  marginRight: 'auto',
  paddingLeft: '1.5rem',
  paddingRight: '1.5rem',
}

const levelConfig = {
  Expert: { label: 'Expert', color: 'bg-blue-600', width: 'w-full', textColor: 'text-blue-600 dark:text-blue-400' },
  Proficient: { label: 'Proficient', color: 'bg-violet-500', width: 'w-3/4', textColor: 'text-violet-600 dark:text-violet-400' },
  Familiar: { label: 'Familiar', color: 'bg-slate-400', width: 'w-1/2', textColor: 'text-slate-500 dark:text-slate-400' },
}

function SkillCard ({ skill }: { skill: Skill }) {
  const [showTooltip, setShowTooltip] = useState(false)
  const config = levelConfig[skill.level]

  return (
    <div
      className='relative group w-full'
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
    >
      <div className='p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700 hover:shadow-md transition-all duration-200 cursor-default h-full'>
        <div className='flex items-center justify-between mb-4'>
          <div className='flex items-center gap-2.5'>
            <span className='text-2xl'>{skill.icon}</span>
            <span className='font-semibold text-base text-slate-800 dark:text-slate-200'>
              {skill.name}
            </span>
          </div>
          <span className={`text-sm font-mono font-semibold ${config.textColor}`}>
            {config.label}
          </span>
        </div>
        <div className='h-2 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden'>
          <div className={`h-full ${config.color} ${config.width} rounded-full transition-all duration-700`} />
        </div>
      </div>
      {showTooltip && (
        <div className='absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs rounded-lg whitespace-nowrap shadow-lg z-10'>
          {skill.tooltip}
          <div className='absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-slate-900 dark:border-t-white' />
        </div>
      )}
    </div>
  )
}

export function SkillsSection () {
  const [activeTab, setActiveTab] = useState('frontend')
  const ref = useRef<HTMLElement>(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const tabs = Object.entries(skillCategories).map(([key, val]) => ({
    key,
    label: val.label,
  }))

  return (
    <section
      id='skills'
      ref={ref}
      style={{ width: '100%', display: 'block' }}
      className='section-padding bg-slate-50/50 dark:bg-slate-900/50'
    >
      <div style={CONTAINER_STYLE}>
        {/* 헤더 */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ textAlign: 'center', marginBottom: '2.5rem' }}
        >
          <p className='text-sm font-mono text-blue-600 dark:text-blue-400 tracking-widest uppercase mb-2'>
            Tech Stack
          </p>
          <h2 className='text-4xl font-bold text-slate-900 dark:text-white mb-3'>
            기술 스택
          </h2>
          <p className='text-slate-600 dark:text-slate-400 text-sm'>
            아이콘에 마우스를 올리면 상세 설명을 확인할 수 있습니다
          </p>
        </motion.div>

        {/* 탭 */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '2rem',
          }}
        >
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                activeTab === tab.key
                  ? 'bg-blue-600 text-white shadow-md shadow-blue-500/25'
                  : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-700 hover:border-blue-300 dark:hover:border-blue-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* 스킬 그리드 */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4'
        >
          {skillCategories[activeTab].skills.map((skill) => (
            <SkillCard key={skill.name} skill={skill} />
          ))}
        </motion.div>

        {/* 레전드 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            marginTop: '2rem',
          }}
        >
          {Object.entries(levelConfig).map(([level, config]) => (
            <div key={level} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <div className={`w-2 h-2 rounded-full ${config.color}`} />
              <span className='text-xs text-slate-500 dark:text-slate-400'>{level}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
