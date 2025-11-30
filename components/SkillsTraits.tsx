'use client'

import { useEffect, useRef, useState } from 'react'

const skillsTraits = [
  {
    skill: "Clear Vision & Direction",
    explanation: "You knew exactly what you wanted: a \"kick-ass,\" \"authentic,\" and \"premium\" logo. You never wavered from the \"RH\" icon reference. This shows strong leadership and definitive taste.",
    portfolioFrame: "Defining and Maintaining Brand Standards",
    icon: "🎯",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    skill: "Decisive & Critical Feedback",
    explanation: "You provided constant, unambiguous, and direct feedback (\"very odd,\" \"very nasty,\" \"not up to the mark,\" \"strip away the badge\"). This is a critical skill for any project, as it saves time and prevents scope creep.",
    portfolioFrame: "Excellence in Design Critiques & Effective Iterative Project Management",
    icon: "⚡",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    skill: "Quality Control & High Standards",
    explanation: "You rejected every attempt that didn't meet your bar, demonstrating that you hold a very high standard for the final deliverable. You refuse to settle for \"good enough.\"",
    portfolioFrame: "Commitment to Quality & Excellence",
    icon: "✨",
    gradient: "from-orange-500 to-red-500"
  },
  {
    skill: "Effective Communication",
    explanation: "You quickly corrected misunderstandings (\"just icon is enough,\" \"we don't have any banana\") and kept the project focused. Your communication, though direct, was highly effective at clarifying the goal.",
    portfolioFrame: "Clear & Focused Communication",
    icon: "💬",
    gradient: "from-green-500 to-emerald-500"
  }
]

export default function SkillsTraits() {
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
          Core Skills
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
        {skillsTraits.map((item, index) => (
          <div 
            key={index} 
            className={`group p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 text-center ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {item.icon}
            </div>
            <h3 className="text-sm font-bold text-white leading-tight">
              {item.skill.split('&')[0].trim()}
            </h3>
            {item.skill.includes('&') && (
              <p className="text-xs text-slate-400 mt-1">
                {item.skill.split('&')[1]?.trim()}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

