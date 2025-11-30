'use client'

import { useEffect, useRef, useState } from 'react'

const technicalSkills = {
  backend: {
    title: "Backend",
    icon: "⚙️",
    skills: [
      { name: "Node.js", level: "Expert", color: "from-green-400 to-emerald-500" },
      { name: "Express.js", level: "Expert", color: "from-gray-400 to-gray-600" },
      { name: "REST APIs", level: "Expert", color: "from-blue-400 to-indigo-500" },
      { name: "SOAP APIs", level: "Proficient", color: "from-purple-400 to-pink-500" },
      { name: "Database Design", level: "Proficient", color: "from-cyan-400 to-blue-500" },
    ],
    gradient: "from-green-950/40 to-emerald-950/40"
  },
  qa: {
    title: "QA & Testing",
    icon: "🧪",
    skills: [
      { name: "Lead QA", level: "Expert", color: "from-blue-400 to-cyan-500" },
      { name: "iOS Testing", level: "Expert", color: "from-blue-400 to-cyan-500" },
      { name: "Android Testing", level: "Expert", color: "from-green-400 to-emerald-500" },
      { name: "Website Testing", level: "Expert", color: "from-purple-400 to-pink-500" },
      { name: "WebView Testing", level: "Expert", color: "from-orange-400 to-red-500" },
      { name: "QA Automation", level: "Proficient", color: "from-yellow-400 to-orange-500" },
      { name: "Test Case Design", level: "Expert", color: "from-pink-400 to-rose-500" },
      { name: "Bug Management", level: "Expert", color: "from-indigo-400 to-purple-500" },
    ],
    gradient: "from-purple-950/40 to-pink-950/40"
  },
  frontend: {
    title: "Frontend",
    icon: "⚛️",
    skills: [
      { name: "React", level: "Expert", color: "from-cyan-400 to-blue-500" },
      { name: "Next.js", level: "Proficient", color: "from-gray-400 to-gray-600" },
      { name: "Vue.js", level: "Proficient", color: "from-green-400 to-emerald-500" },
      { name: "Redux.js", level: "Proficient", color: "from-purple-400 to-pink-500" },
      { name: "TailwindCSS", level: "Expert", color: "from-teal-400 to-cyan-500" },
      { name: "JavaScript", level: "Expert", color: "from-yellow-400 to-orange-500" },
      { name: "HTML/CSS", level: "Expert", color: "from-orange-400 to-red-500" },
    ],
    gradient: "from-cyan-950/40 to-blue-950/40"
  },
  tools: {
    title: "Tools & Others",
    icon: "🛠️",
    skills: [
      { name: "VS Code", level: "Expert", color: "from-blue-400 to-indigo-500" },
      { name: "Git", level: "Expert", color: "from-orange-400 to-red-500" },
      { name: "WebView Debugging", level: "Expert", color: "from-yellow-400 to-orange-500" },
      { name: "Local Environment Setup", level: "Expert", color: "from-blue-400 to-cyan-500" },
    ],
    gradient: "from-orange-950/40 to-red-950/40"
  }
}

export default function TechnicalSkills() {
  const [visible, setVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true)
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const getLevelBadge = (level: string) => {
    switch (level) {
      case "Expert":
        return "bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg shadow-green-500/50"
      case "Proficient":
        return "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg shadow-blue-500/50"
      case "Learning":
        return "bg-gradient-to-r from-purple-500 to-pink-600 text-white shadow-lg shadow-purple-500/50"
      default:
        return "bg-gradient-to-r from-gray-500 to-gray-600 text-white"
    }
  }

  // Flatten all skills for a simpler grid view
  const allSkills = Object.values(technicalSkills).flatMap(category => 
    category.skills.map(skill => ({ ...skill, category: category.title, icon: category.icon }))
  )

  return (
    <section ref={sectionRef} className="section-container relative py-24">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 text-white">
          Tech Stack
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
        {allSkills.map((skill, index) => (
          <div 
            key={index}
            className={`p-4 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-xl border border-slate-700/30 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-white font-semibold text-sm">{skill.name}</span>
              <span className={`px-2 py-0.5 rounded text-xs font-bold ${skill.level === 'Expert' ? 'bg-cyan-500/20 text-cyan-400' : 'bg-blue-500/20 text-blue-400'}`}>
                {skill.level}
              </span>
            </div>
            <div className="text-xs text-slate-400">{skill.category}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

