'use client'

import { useEffect, useRef, useState } from 'react'

const strengths = [
  {
    title: "Strong Technical Problem Solver",
    emoji: "🔧",
    description: "You're consistently able to:",
    points: [
      "Break down technical errors (React, Node, SQL, APIs, WebView, Tailwind, Next.js)",
      "Understand logs, find the root issue, and fix it",
      "Debug complex problems even without detailed instructions"
    ],
    highlight: "This shows that you're not just coding — you think like a developer.",
    gradient: "from-blue-600 to-cyan-500",
    bgGradient: "from-blue-950/30 to-cyan-950/30"
  },
  {
    title: "Skilled in Web Development",
    emoji: "🌐",
    description: "You have hands-on experience in:",
    points: [
      "React",
      "Next.js",
      "TailwindCSS",
      "Node.js / Express",
      "API integration (REST & SOAP)",
      "Frontend debugging",
      "Local environment setup"
    ],
    highlight: "You confidently work across both frontend and backend issues.",
    gradient: "from-purple-600 to-pink-500",
    bgGradient: "from-purple-950/30 to-pink-950/30"
  },
  {
    title: "Curious About Automation & Testing",
    emoji: "🧪",
    description: "You've asked deep questions about:",
    points: [
      "Selenium automation",
      "Using AI for testing",
      "Understanding how different APIs work"
    ],
    highlight: "This shows you're exploring test automation and quality engineering.",
    gradient: "from-orange-600 to-red-500",
    bgGradient: "from-orange-950/30 to-red-950/30"
  },
  {
    title: "Good With Tools & Dev Environment Setup",
    emoji: "🛠️",
    description: "You can work with:",
    points: [
      "npm packages",
      "VS Code",
      "SQL tools like TablePlus",
      "Local ports & configuration",
      "Android APK debugging",
      "Web servers & local builds"
    ],
    highlight: "You troubleshoot environments like a pro.",
    gradient: "from-green-600 to-emerald-500",
    bgGradient: "from-green-950/30 to-emerald-950/30"
  },
  {
    title: "Fast Learner",
    emoji: "🧩",
    description: "Learning capabilities:",
    points: [
      "From React to networking to SQL to APIs — you switch topics quickly",
      "You absorb new concepts rapidly",
      "You don't give up until you understand the exact step-by-step process"
    ],
    highlight: "You adapt and learn new technologies with ease.",
    gradient: "from-indigo-600 to-purple-500",
    bgGradient: "from-indigo-950/30 to-purple-950/30"
  },
  {
    title: "Clear Communication & Asking the Right Questions",
    emoji: "💬",
    description: "You always ask:",
    points: [
      "\"Explain clearly\"",
      "\"Where should I run this?\"",
      "\"What exactly should I do?\""
    ],
    highlight: "This shows a very strong clarification mindset, which is essential for real developers working in teams.",
    gradient: "from-rose-600 to-pink-500",
    bgGradient: "from-rose-950/30 to-pink-950/30"
  }
]

export default function AboutStrengths() {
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
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-6xl mx-auto">
        {strengths.map((strength, index) => (
          <div 
            key={index} 
            className={`group p-6 bg-slate-900/50 rounded-2xl border border-slate-800 hover:border-cyan-500/50 transition-all duration-300 hover:scale-105 text-center ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
              {strength.emoji}
            </div>
            <h3 className="text-sm font-bold text-white mb-2 leading-tight">
              {strength.title.split(' ').slice(0, 3).join(' ')}
            </h3>
            {strength.title.split(' ').length > 3 && (
              <p className="text-xs text-slate-400">
                {strength.title.split(' ').slice(3).join(' ')}
              </p>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

