'use client'

import { useEffect, useRef, useState } from 'react'

const overallStrengths = [
  { text: "Debugging", emoji: "🐛", color: "from-red-500 to-orange-500" },
  { text: "Breaking complex issues into simple steps", emoji: "🧩", color: "from-blue-500 to-cyan-500" },
  { text: "Learning fast", emoji: "⚡", color: "from-yellow-500 to-orange-500" },
  { text: "Asking the right technical questions", emoji: "❓", color: "from-purple-500 to-pink-500" },
  { text: "Understanding real-world dev setups", emoji: "🌐", color: "from-green-500 to-emerald-500" },
  { text: "Persistence until things work", emoji: "💪", color: "from-indigo-500 to-purple-500" },
  { text: "React ecosystem knowledge", emoji: "⚛️", color: "from-cyan-500 to-blue-500" },
  { text: "Technical curiosity", emoji: "🔬", color: "from-pink-500 to-rose-500" },
  { text: "Practical problem-solving", emoji: "🎯", color: "from-orange-500 to-red-500" }
]

export default function OverallStrengths() {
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
          Strengths
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>
      
      <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto mb-16">
        {overallStrengths.map((strength, index) => (
          <div 
            key={index}
            className={`group px-6 py-3 rounded-full bg-slate-900/50 border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:scale-110 flex items-center gap-2 ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <span className="text-2xl">{strength.emoji}</span>
            <span className="text-white font-medium text-sm">{strength.text}</span>
          </div>
        ))}
      </div>
      
      {/* Final CTA */}
      <div className="text-center">
        <div className={`inline-block p-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-3xl shadow-2xl text-white ${visible ? 'scale-in' : ''}`}>
          <div className="text-5xl mb-4">🔥</div>
          <p className="text-3xl font-black mb-2">Ready to Build</p>
          <p className="text-lg text-orange-100">
            Combining technical expertise with problem-solving excellence
          </p>
        </div>
      </div>
    </section>
  )
}

