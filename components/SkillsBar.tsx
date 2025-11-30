'use client'

import { useEffect, useState } from 'react'

const skills = [
  'HTML5',
  'CSS',
  'JavaScript',
  'Node.js',
  'React',
  'Git',
  'GitHub',
  'TypeScript',
  'Next.js',
  'TailwindCSS',
  'QA Testing',
  'AI Testing'
]

export default function SkillsBar() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(true)
  }, [])

  return (
    <div className="w-full backdrop-blur-sm bg-black/30 border-t border-purple-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-center gap-6 text-white">
          {skills.map((skill, index) => (
            <span 
              key={index}
              className={`text-sm font-medium text-slate-300 hover:text-purple-400 transition-all duration-300 cursor-default ${
                visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
              }`}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

