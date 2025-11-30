'use client'

export default function CircuitBoardGraphic() {
  return (
    <svg className="w-full h-full" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Main diagonal circuit paths - from top-right to center */}
      <path d="M500 50 L450 150 L350 200 L250 250 L200 300" 
            stroke="rgba(168, 85, 247, 0.7)" 
            strokeWidth="2.5" 
            fill="none" 
            strokeLinecap="round"
            className="animate-pulse" />
      <path d="M550 100 L500 200 L400 250 L300 300 L250 350" 
            stroke="rgba(236, 72, 153, 0.7)" 
            strokeWidth="2.5" 
            fill="none" 
            strokeLinecap="round"
            style={{ animationDelay: '0.5s' }} />
      <path d="M500 150 L450 250 L350 300 L250 350" 
            stroke="rgba(168, 85, 247, 0.6)" 
            strokeWidth="2" 
            fill="none" 
            strokeLinecap="round" />
      
      {/* Horizontal connections */}
      <path d="M400 200 L350 250" 
            stroke="rgba(236, 72, 153, 0.5)" 
            strokeWidth="2" 
            strokeDasharray="4,4" />
      <path d="M300 300 L250 350" 
            stroke="rgba(168, 85, 247, 0.5)" 
            strokeWidth="2" 
            strokeDasharray="4,4" />
      
      {/* Circuit nodes - glowing */}
      <circle cx="450" cy="150" r="5" fill="rgba(168, 85, 247, 0.9)" className="animate-pulse" />
      <circle cx="350" cy="200" r="5" fill="rgba(236, 72, 153, 0.9)" />
      <circle cx="250" cy="250" r="5" fill="rgba(168, 85, 247, 0.9)" className="animate-pulse" style={{ animationDelay: '0.3s' }} />
      <circle cx="200" cy="300" r="5" fill="rgba(236, 72, 153, 0.9)" />
      <circle cx="500" cy="200" r="5" fill="rgba(168, 85, 247, 0.9)" />
      <circle cx="400" cy="250" r="5" fill="rgba(236, 72, 153, 0.9)" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
      <circle cx="300" cy="300" r="5" fill="rgba(168, 85, 247, 0.9)" />
      <circle cx="250" cy="350" r="5" fill="rgba(236, 72, 153, 0.9)" />
      
      {/* Bug icon - QA symbol - positioned near center */}
      <g transform="translate(300, 300)">
        <path d="M-25 -12 L-12 -25 L12 -25 L25 -12 L18 0 L25 12 L12 25 L-12 25 L-25 12 L-18 0 Z" 
              fill="rgba(168, 85, 247, 0.4)" 
              stroke="rgba(236, 72, 153, 0.9)" 
              strokeWidth="2.5" />
        <circle cx="-12" cy="-6" r="4" fill="rgba(236, 72, 153, 1)" />
        <circle cx="12" cy="-6" r="4" fill="rgba(236, 72, 153, 1)" />
      </g>
    </svg>
  )
}

