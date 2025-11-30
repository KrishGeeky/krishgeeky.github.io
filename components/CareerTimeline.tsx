'use client'

import { useEffect, useRef, useState } from 'react'

const career = [
  {
    company: "Praavi",
    role: "Backend Developer & QA",
    focus: "Backend + QA",
    period: "Previous",
    description: "Expanded skills to include backend development and quality assurance. Worked on building scalable backend systems and comprehensive testing strategies.",
    highlights: [
      "Developed RESTful APIs using Node.js and Express.js",
      "Implemented comprehensive testing strategies for backend services",
      "Worked on database design and optimization",
      "Collaborated with frontend team for seamless integration"
    ],
    icon: "⚙️",
    gradient: "from-purple-600 to-pink-600",
    bgGradient: "from-purple-950/40 to-pink-950/40",
    status: "previous"
  },
  {
    company: "OneBharat",
    role: "Frontend Developer",
    focus: "Frontend",
    period: "Started Here",
    description: "Started my career from scratch as a Frontend Developer. Learned the fundamentals of web development and built user interfaces.",
    highlights: [
      "Built responsive user interfaces using React",
      "Learned HTML, CSS, and JavaScript fundamentals",
      "Worked on component-based architecture",
      "Gained experience in modern frontend development"
    ],
    icon: "🎨",
    gradient: "from-orange-600 to-red-600",
    bgGradient: "from-orange-950/40 to-red-950/40",
    status: "start"
  }
]

export default function CareerTimeline() {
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
          Experience
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>

      <div className="max-w-5xl mx-auto space-y-6">
        {career.map((job, index) => (
          <div 
            key={index}
            className={`p-8 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/50 transition-all duration-300 ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-6">
              <div className="text-5xl flex-shrink-0">{job.icon}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between flex-wrap gap-4 mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-1">
                      {job.company}
                    </h3>
                    <p className="text-cyan-400 font-semibold text-lg">{job.role}</p>
                    <p className="text-slate-400 text-sm mt-1">{job.focus}</p>
                  </div>
                  {job.status === 'current' && (
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r from-cyan-500 to-blue-500 text-white">
                      CURRENT
                    </span>
                  )}
                </div>
                <p className="text-slate-300 text-sm leading-relaxed mb-4">
                  {job.description}
                </p>
                {job.highlights && (
                  <div className="mt-4 pt-4 border-t border-slate-700/50">
                    <p className="text-cyan-400 font-semibold text-sm mb-2 uppercase tracking-wider">Key Highlights</p>
                    <ul className="space-y-1.5">
                      {job.highlights.map((highlight, idx) => (
                        <li key={idx} className="text-slate-300 text-sm flex items-start gap-2">
                          <span className="text-cyan-400 mt-1">•</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

