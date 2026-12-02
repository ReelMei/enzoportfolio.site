import React, { useEffect, useState } from 'react'
import Navbar from './components/layouts/Navbar'
import Hero from './components/sections/Hero'
import About from './components/sections/About'
import Skill from './components/sections/Skill'
import Project from './components/sections/Project'
import Contributions from './components/sections/Contributions'
import Offer from './components/sections/Offer'
import Contact from './components/sections/Contact'
import Footer from './components/layouts/Footer'

const App = () => {
  const [theme, setTheme] = useState(() => (
    window.localStorage.getItem('portfolio-theme') === 'light' ? 'light' : 'dark'
  ))

  useEffect(() => {
    window.localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  return (
    <div data-theme={theme} className='min-h-screen bg-black'>
      <Navbar
        theme={theme}
        onThemeToggle={() => setTheme((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')}
      />

      <main>
        < Hero />
        <About />
        <Skill />
        <Project />
        <Contributions />
        <Offer />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}

export default App
