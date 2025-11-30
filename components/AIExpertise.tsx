'use client'

import { useEffect, useRef, useState } from 'react'

const aiUseCases = [
  {
    title: "AI-Powered Testing",
    icon: "🤖",
    description: "Leveraging AI to enhance testing efficiency and accuracy. Using AI tools to automate test case generation, identify edge cases, and optimize testing workflows.",
    gradient: "from-blue-600 to-cyan-500",
    bgGradient: "from-blue-950/40 to-cyan-950/40",
    details: [
      "AI-driven test case generation",
      "Intelligent bug detection",
      "Automated test optimization",
      "Smart test coverage analysis"
    ]
  },
  {
    title: "AI in Daily Workflow",
    icon: "⚡",
    description: "Deeply integrated AI into daily testing practices. Using AI to accelerate testing cycles, improve quality, and create innovative testing solutions.",
    gradient: "from-purple-600 to-pink-500",
    bgGradient: "from-purple-950/40 to-pink-950/40",
    details: [
      "AI-assisted test execution",
      "Intelligent test data generation",
      "AI-powered debugging",
      "Automated quality assurance"
    ]
  },
  {
    title: "AI Creation & Innovation",
    icon: "✨",
    description: "Creating and building with AI. Using AI tools to develop testing frameworks, generate test scripts, and innovate in the QA space.",
    gradient: "from-orange-600 to-red-500",
    bgGradient: "from-orange-950/40 to-red-950/40",
    details: [
      "AI-generated test scripts",
      "Custom AI testing tools",
      "Innovative QA solutions",
      "AI-enhanced frameworks"
    ]
  },
  {
    title: "AI-Driven Quality",
    icon: "🎯",
    description: "Concentrated focus on using AI to ensure the highest quality standards. AI helps identify patterns, predict failures, and maintain excellence.",
    gradient: "from-green-600 to-emerald-500",
    bgGradient: "from-green-950/40 to-emerald-950/40",
    details: [
      "Predictive quality analysis",
      "AI pattern recognition",
      "Intelligent quality metrics",
      "Automated quality gates"
    ]
  }
]

export default function AIExpertise() {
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
          AI in Testing
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>

      {/* Main Highlight */}
      <div className="max-w-4xl mx-auto mb-12">
        <div className={`p-8 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 text-center ${visible ? 'fade-in-up' : ''}`}>
          <div className="text-6xl mb-4">🤖</div>
          <p className="text-2xl font-bold text-white mb-3">
            AI-First Testing Approach
          </p>
          <p className="text-slate-300 leading-relaxed mb-4">
            Very much concentrated on using <span className="text-cyan-400 font-semibold">AI in testing</span> and <span className="text-cyan-400 font-semibold">creating with AI</span> in daily work. AI has revolutionized my testing approach, enabling me to deliver higher quality results faster and more efficiently.
          </p>
          <p className="text-slate-400 text-sm italic">
            "AI isn't just a tool—it's a partner in creating exceptional quality"
          </p>
        </div>
      </div>

      {/* AI Use Cases - Detailed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {aiUseCases.map((useCase, index) => (
          <div 
            key={index}
            className={`p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.02] ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="text-5xl">{useCase.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  {useCase.title}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {useCase.description}
                </p>
                <div className="space-y-1.5">
                  {useCase.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="text-slate-300 text-sm flex items-start gap-2">
                      <span className="text-cyan-400 mt-1">•</span>
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* LinkedIn CTA */}
      <div className="mt-12 text-center">
        <a
          href="https://www.linkedin.com/in/sai-krishna-dannana/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl text-white font-semibold hover:from-cyan-400 hover:to-blue-400 transition-all duration-300 shadow-lg shadow-cyan-500/50 hover:scale-105"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
          </svg>
          <span>Follow for AI Insights</span>
        </a>
      </div>
    </section>
  )
}

