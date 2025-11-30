'use client'

import { useEffect, useRef, useState } from 'react'

const education = [
  {
    degree: "Bachelor of Technology",
    field: "Computer Science & Engineering",
    institution: "JNTUH (Jawaharlal Nehru Technological University Hyderabad)",
    location: "Hyderabad",
    period: "Graduated",
    icon: "🎓",
    gradient: "from-blue-600 to-cyan-500",
    bgGradient: "from-blue-950/40 to-cyan-950/40"
  },
  {
    degree: "+2 (Intermediate)",
    field: "Science",
    institution: "Narayana Junior College",
    location: "Hyderabad",
    period: "Completed",
    icon: "📚",
    gradient: "from-purple-600 to-pink-500",
    bgGradient: "from-purple-950/40 to-pink-950/40"
  }
]

export default function Education() {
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

  return (
    <section ref={sectionRef} className="section-container relative py-24">
      <div className="text-center mb-12">
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black mb-4 text-white">
          Education
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>

      <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        {education.map((edu, index) => (
          <div 
            key={index}
            className={`p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-4xl mb-4">{edu.icon}</div>
            <h3 className="text-xl font-bold text-white mb-2">{edu.degree}</h3>
            <p className="text-slate-400 text-sm mb-2">{edu.institution}</p>
            <p className="text-slate-500 text-xs">{edu.location}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

