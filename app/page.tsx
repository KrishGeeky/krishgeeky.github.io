import Navbar from '@/components/Navbar'
import ScrollToTop from '@/components/ScrollToTop'
import Hero from '@/components/Hero'
import SkillsBar from '@/components/SkillsBar'
import About from '@/components/About'
import CareerTimeline from '@/components/CareerTimeline'
import JiviExperience from '@/components/JiviExperience'
import Education from '@/components/Education'
import SkillsTraits from '@/components/SkillsTraits'
import AboutStrengths from '@/components/AboutStrengths'
import TechnicalSkills from '@/components/TechnicalSkills'
import QATesting from '@/components/QATesting'
import AIExpertise from '@/components/AIExpertise'
import OverallStrengths from '@/components/OverallStrengths'
import Contact from '@/components/Contact'

export default function Home() {
  return (
    <main className="min-h-screen relative">
      <Navbar />
      <ScrollToTop />
      <div id="home">
        <Hero />
      </div>
      <div id="about">
        <About />
      </div>
      <div id="experience">
        <CareerTimeline />
        <JiviExperience />
      </div>
      <div id="education">
        <Education />
      </div>
      <div id="skills">
        <SkillsTraits />
        <AboutStrengths />
        <TechnicalSkills />
      </div>
      <div id="qa-testing">
        <QATesting />
        <AIExpertise />
      </div>
      <OverallStrengths />
      <div id="contact">
        <Contact />
      </div>
      
      {/* Footer */}
      <footer className="section-container border-t border-slate-800/50 mt-20">
        <div className="text-center text-slate-500">
          <p className="text-lg mb-2">Built with precision and passion</p>
          <p className="text-sm">© 2025 | Sai Krishna - SDE-1 at Jivi</p>
        </div>
      </footer>
    </main>
  )
}

