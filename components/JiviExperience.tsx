'use client'

import { useEffect, useRef, useState } from 'react'

const jiviRoles = [
  {
    title: "Software Engineer (Web & QA)",
    period: "Mar 2024 - Dec 2024",
    duration: "10 months",
    type: "Full-time · On-site",
    icon: "🚀",
    gradient: "from-blue-600 to-indigo-600",
    bgGradient: "from-blue-950/40 to-indigo-950/40",
    responsibilities: [
      {
        category: "Lead QA Leadership",
        items: [
          "Lead QA for all platforms: Android, iOS, Web, and internal tools",
          "Own and test critical financial flows like pay-ins and pay-outs",
          "Design and execute test cases from scratch",
          "Raise and manage bugs systematically across teams"
        ]
      },
      {
        category: "Agile Development",
        items: [
          "Work in a fast-paced, agile setup",
          "Deeply embedded with the dev team",
          "Ensure smooth and bug-free user journeys across platforms"
        ]
      },
      {
        category: "Quality Excellence",
        items: [
          "Implement robust testing protocols for web views and mobile applications",
          "Collaborate with development team for seamless QA integration",
          "Foster a culture of excellence within startup environment"
        ]
      }
    ]
  },
  {
    title: "Software Engineer",
    period: "Oct 2023 - Mar 2024",
    duration: "6 months",
    type: "Internship · Hybrid",
    icon: "🎓",
    gradient: "from-cyan-600 to-blue-600",
    bgGradient: "from-cyan-950/40 to-blue-950/40",
    responsibilities: [
      {
        category: "Quality Assurance",
        items: [
          "Contributed to enhancing product quality",
          "Implemented robust testing protocols for web views",
          "Tested mobile applications comprehensively"
        ]
      },
      {
        category: "Team Collaboration",
        items: [
          "Collaborated with development team",
          "Ensured seamless integration of QA practices",
          "Fostered culture of excellence"
        ]
      }
    ]
  }
]

export default function JiviExperience() {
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
          Jivi AI
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>

      <div className="max-w-5xl mx-auto space-y-8">
        {jiviRoles.map((role, index) => (
          <div 
            key={index}
            className={`p-8 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/50 transition-all duration-300 ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="text-5xl">{role.icon}</div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-1">{role.title}</h3>
                <div className="flex items-center gap-4 text-slate-400 text-sm">
                  <span>{role.type}</span>
                  <span>•</span>
                  <span>{role.duration}</span>
                </div>
              </div>
            </div>

            {/* Responsibilities */}
            <div className="space-y-4">
              {role.responsibilities.map((responsibility, respIndex) => (
                <div key={respIndex} className="p-4 bg-slate-900/40 rounded-xl border border-slate-800/50">
                  <h4 className="text-cyan-400 font-semibold mb-2 text-sm uppercase tracking-wider">
                    {responsibility.category}
                  </h4>
                  <ul className="space-y-1.5">
                    {responsibility.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="text-slate-300 text-sm flex items-start gap-2">
                        <span className="text-cyan-400 mt-1">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

