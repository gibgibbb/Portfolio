import About from './components/About'
import Education from './components/Education'
import Header from './components/Header'
import Projects from './components/Projects'
import Skills from './components/Skills'
import SocialLinks from './components/SocialLinks'
import { portfolioData } from './data/portfolioData'
import './App.css'

function App() {
  const { profile, about, skills, projects, education, socialLinks } = portfolioData

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <Header profile={profile} />
      <main id="main-content" className="main-content">
        <About summary={about.summary} />
        <Skills categories={skills} />
        <Projects projects={projects} />
        <Education entries={education} />
        <SocialLinks links={socialLinks} />
      </main>
    </div>
  )
}

export default App
