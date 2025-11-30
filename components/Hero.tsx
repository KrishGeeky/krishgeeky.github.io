'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import SkillsBar from './SkillsBar'
import CircuitPattern from './CircuitPattern'
import CircuitBoardGraphic from './CircuitBoardGraphic'

export default function Hero() {
  const [mounted, setMounted] = useState(false)
  const [showHello, setShowHello] = useState(false)
  const [showName, setShowName] = useState(false)
  const [showRole, setShowRole] = useState(false)
  const [showButtons, setShowButtons] = useState(false)
  const [showImage, setShowImage] = useState(false)

  useEffect(() => {
    setMounted(true)
    // Staggered animations
    setTimeout(() => setShowHello(true), 200)
    setTimeout(() => setShowName(true), 600)
    setTimeout(() => setShowRole(true), 1000)
    setTimeout(() => setShowButtons(true), 1400)
    setTimeout(() => setShowImage(true), 800)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Circuit Board Pattern Background - Right Side */}
      <div className="absolute right-0 top-0 w-1/2 h-full opacity-20 pointer-events-none z-0">
        <CircuitPattern />
      </div>
      
      <div className="section-container relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center w-full">
          {/* Left Side - Name and Info */}
          <div className="space-y-8">
            {/* Name - Large and Bold */}
            <h1 
              className={`text-7xl sm:text-8xl lg:text-9xl font-black text-white transition-all duration-1000 tracking-tighter ${
                showName 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-20'
              }`}
            >
              Sai Krishna
            </h1>

            {/* Role */}
            <h2 
              className={`text-3xl sm:text-4xl lg:text-5xl font-normal text-white transition-all duration-1000 ${
                showRole 
                  ? 'opacity-100 translate-x-0' 
                  : 'opacity-0 -translate-x-10'
              }`}
              style={{ transitionDelay: showRole ? '0.3s' : '0s' }}
            >
              Quality Assurance Engineer
            </h2>

            {/* CTA Button */}
            <div 
              className={`pt-6 transition-all duration-1000 ${
                showButtons 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-5'
              }`}
            >
              <a
                href="#contact"
                className="inline-block px-8 py-3 border-2 border-purple-500 text-purple-400 font-semibold text-lg hover:bg-purple-500 hover:text-white transition-all duration-300 hover:scale-105"
              >
                Download CV
              </a>
            </div>
          </div>

          {/* Right Side - Circuit Board Graphic with Profile */}
          <div className="flex justify-center lg:justify-end relative h-[600px]">
            <div 
              className={`relative w-full h-full transition-all duration-1000 ${
                showImage 
                  ? 'opacity-100 scale-100' 
                  : 'opacity-0 scale-90'
              }`}
            >
              {/* Circuit Board SVG Pattern - Background */}
              <div className="absolute inset-0 w-full h-full opacity-40">
                <CircuitBoardGraphic />
              </div>
              
              {/* Profile Image - Centered in circuit pattern */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-purple-500/90 shadow-[0_0_50px_rgba(168,85,247,1)]">
                  <img
                    src="/profile.png"
                    alt="Sai Krishna"
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement
                      target.style.display = 'none'
                      if (target.parentElement) {
                        target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-5xl font-black text-purple-400">SK</div>'
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Skills Bar at Bottom - Fixed at bottom of viewport */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pb-8">
        <SkillsBar />
      </div>
    </section>
  )
}

