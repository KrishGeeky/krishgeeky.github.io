'use client'

import { useEffect, useRef, useState } from 'react'

export default function About() {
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
          About Me
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          <div className="text-center p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-xl border border-slate-700/30 hover:border-cyan-500/50 transition-all hover:scale-105">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">Lead</div>
            <div className="text-sm text-slate-400">QA Engineer</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-xl border border-slate-700/30 hover:border-cyan-500/50 transition-all hover:scale-105">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">AI</div>
            <div className="text-sm text-slate-400">Powered Testing</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-xl border border-slate-700/30 hover:border-cyan-500/50 transition-all hover:scale-105">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">4+</div>
            <div className="text-sm text-slate-400">Platforms</div>
          </div>
          <div className="text-center p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-xl border border-slate-700/30 hover:border-cyan-500/50 transition-all hover:scale-105">
            <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent mb-2">100%</div>
            <div className="text-sm text-slate-400">Quality</div>
          </div>
        </div>

        {/* Main Content - Detailed */}
        <div className={`space-y-8 ${visible ? 'fade-in-up' : ''}`}>
          {/* Introduction */}
          <div className="p-8 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/30 transition-all">
            <h3 className="text-2xl font-bold text-white mb-4">Who I Am</h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              I'm <span className="text-cyan-400 font-semibold">Sai Krishna</span>, a passionate <span className="text-cyan-400 font-semibold">Software Engineer</span> specializing in <span className="text-cyan-400 font-semibold">Quality Assurance</span> and <span className="text-cyan-400 font-semibold">Full-Stack Development</span>. Currently serving as <span className="text-cyan-400 font-semibold">Lead QA</span> at <span className="text-cyan-400">Jivi AI</span>, where I ensure the highest quality standards across all platforms.
            </p>
            <p className="text-slate-300 leading-relaxed">
              My journey started from scratch at <span className="text-cyan-400">OneBharat</span> as a Frontend Developer, expanded to Backend & QA at <span className="text-cyan-400">Praavi</span>, and now I'm leading quality initiatives at <span className="text-cyan-400">Jivi AI</span>. I love coding, finding innovative solutions, and using <span className="text-cyan-400 font-semibold">AI-powered tools</span> to enhance testing efficiency.
            </p>
          </div>

          {/* Grid of Details */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Current Role */}
            <div className="p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/30 transition-all hover:scale-[1.02]">
              <div className="text-3xl mb-3">💼</div>
              <h3 className="text-xl font-bold text-white mb-3">Current Role</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                <span className="text-cyan-400 font-semibold">Software Engineer (Web & QA)</span> at <span className="text-cyan-400">Jivi AI</span>
              </p>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Lead QA for Android, iOS, Web & internal tools</li>
                <li>• Own critical financial flows (pay-ins & pay-outs)</li>
                <li>• Design test cases from scratch</li>
                <li>• Systematic bug management</li>
              </ul>
            </div>

            {/* AI & Innovation */}
            <div className="p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/30 transition-all hover:scale-[1.02]">
              <div className="text-3xl mb-3">🤖</div>
              <h3 className="text-xl font-bold text-white mb-3">AI-Powered Testing</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Very much concentrated on using <span className="text-cyan-400 font-semibold">AI in testing</span> and creating innovative solutions
              </p>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• AI-driven test case generation</li>
                <li>• Automated bug detection</li>
                <li>• Intelligent test coverage analysis</li>
                <li>• AI-assisted quality assurance</li>
              </ul>
            </div>

            {/* Skills & Expertise */}
            <div className="p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/30 transition-all hover:scale-[1.02]">
              <div className="text-3xl mb-3">⚡</div>
              <h3 className="text-xl font-bold text-white mb-3">Core Expertise</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Full-stack development with focus on quality
              </p>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• React, Next.js, Node.js, Express.js</li>
                <li>• Multi-platform QA (iOS, Android, Web)</li>
                <li>• API Testing (REST, SOAP)</li>
                <li>• Test automation & CI/CD</li>
              </ul>
            </div>

            {/* Passion */}
            <div className="p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/30 transition-all hover:scale-[1.02]">
              <div className="text-3xl mb-3">🚀</div>
              <h3 className="text-xl font-bold text-white mb-3">My Passion</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-3">
                Love to code & find new interesting stuff
              </p>
              <ul className="text-slate-400 text-sm space-y-1">
                <li>• Continuous learning & growth</li>
                <li>• Building scalable solutions</li>
                <li>• Exploring new technologies</li>
                <li>• Sharing knowledge on LinkedIn</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

