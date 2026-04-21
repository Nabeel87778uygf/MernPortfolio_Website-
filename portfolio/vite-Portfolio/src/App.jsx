import { useState } from 'react'
import Navbar from './components/Navbar';
import Home from './components/Home';
import Aboutme from './components/Aboutme';
import Projects from './components/Projects';
import './App.css'
import Skills from './components/Skills';
import ContactSection from './components/ContactSection'


function App() {


  return (
    <>
      <div>
        <Navbar />
        <Home />
        <Aboutme />
        <Projects />
        <Skills />
        <ContactSection />

      </div>

    </>
  )
}

export default App
