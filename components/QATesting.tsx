'use client'

import { useEffect, useRef, useState } from 'react'

const qaPlatforms = [
  {
    platform: "iOS Testing",
    icon: "📱",
    description: "Comprehensive testing on iOS devices, ensuring smooth user experience and app functionality",
    gradient: "from-blue-600 to-cyan-500",
    bgGradient: "from-blue-950/40 to-cyan-950/40",
    tests: ["Functional Testing", "UI/UX Testing", "Performance Testing", "Device Compatibility"]
  },
  {
    platform: "Android Testing",
    icon: "🤖",
    description: "Extensive Android testing across multiple devices and versions",
    gradient: "from-green-600 to-emerald-500",
    bgGradient: "from-green-950/40 to-emerald-950/40",
    tests: ["Device Testing", "Version Compatibility", "Performance Optimization", "Bug Detection"]
  },
  {
    platform: "Website Testing",
    icon: "🌐",
    description: "Full-stack website testing including frontend, backend, and integrations",
    gradient: "from-purple-600 to-pink-500",
    bgGradient: "from-purple-950/40 to-pink-950/40",
    tests: ["Cross-browser Testing", "Responsive Design", "API Testing", "Security Testing"]
  },
  {
    platform: "WebView Testing",
    icon: "🔍",
    description: "Specialized testing for WebView implementations in mobile applications",
    gradient: "from-orange-600 to-red-500",
    bgGradient: "from-orange-950/40 to-red-950/40",
    tests: ["WebView Integration", "Hybrid App Testing", "JavaScript Testing", "Bridge Testing"]
  }
]

export default function QATesting() {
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
          QA Testing
        </h2>
        <div className="w-24 h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-rose-500 mx-auto animate-pulse"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {qaPlatforms.map((platform, index) => (
          <div 
            key={index}
            className={`group p-6 bg-gradient-to-br from-slate-900/60 to-slate-800/40 rounded-2xl border border-slate-700/30 hover:border-cyan-500/50 transition-all duration-300 hover:scale-[1.02] ${visible ? 'fade-in-up' : ''}`}
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="text-5xl group-hover:scale-110 transition-transform duration-300">{platform.icon}</div>
              <div className="flex-1">
                <h3 className="text-xl font-bold text-white mb-2">
                  {platform.platform}
                </h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {platform.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {platform.tests.map((test, testIndex) => (
                    <span 
                      key={testIndex}
                      className="px-3 py-1 bg-slate-900/50 border border-slate-700/50 rounded-lg text-cyan-400 text-xs font-medium"
                    >
                      {test}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

    </section>
  )
}

