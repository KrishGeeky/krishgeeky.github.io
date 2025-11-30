'use client'

export default function CircuitPattern() {
  return (
    <svg className="w-full h-full" viewBox="0 0 800 1200" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Circuit lines */}
      <path d="M100 50 L300 150 L500 100 L700 200" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="2" fill="none" />
      <path d="M150 200 L350 300 L550 250 L750 350" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="2" fill="none" />
      <path d="M200 400 L400 500 L600 450 L800 550" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="2" fill="none" />
      <path d="M50 600 L250 700 L450 650 L650 750" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="2" fill="none" />
      <path d="M100 800 L300 900 L500 850 L700 950" stroke="rgba(168, 85, 247, 0.3)" strokeWidth="2" fill="none" />
      
      {/* Circuit nodes */}
      <circle cx="300" cy="150" r="4" fill="rgba(168, 85, 247, 0.5)" />
      <circle cx="500" cy="100" r="4" fill="rgba(236, 72, 153, 0.5)" />
      <circle cx="700" cy="200" r="4" fill="rgba(168, 85, 247, 0.5)" />
      <circle cx="350" cy="300" r="4" fill="rgba(236, 72, 153, 0.5)" />
      <circle cx="550" cy="250" r="4" fill="rgba(168, 85, 247, 0.5)" />
      <circle cx="400" cy="500" r="4" fill="rgba(236, 72, 153, 0.5)" />
      <circle cx="600" cy="450" r="4" fill="rgba(168, 85, 247, 0.5)" />
      <circle cx="250" cy="700" r="4" fill="rgba(236, 72, 153, 0.5)" />
      <circle cx="500" cy="850" r="4" fill="rgba(168, 85, 247, 0.5)" />
    </svg>
  )
}

