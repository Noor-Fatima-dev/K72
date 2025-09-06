import React, { useRef, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Agence from './pages/Agence'
import Projects from './pages/Projects'
import Navbar from './components/Navigation/Navbar'
import FullScreenNav from './components/Navigation/FullScreenNav'
import { ReactLenis } from 'lenis/react'

function App() {
  const lenisRef = useRef()
  
  useEffect(() => {
    function update(time) {
      lenisRef.current?.lenis?.raf(time)
    }
  
    const rafId = requestAnimationFrame(update)
  
    return () => cancelAnimationFrame(rafId)
  }, [])
  
  return (
    <div>
      <ReactLenis root options={{ autoRaf: false }} ref={lenisRef} />
      <Navbar />
      <FullScreenNav />
      <Routes>
        <Route path='/' element={ <Home /> } />
        <Route path='/agence' element={ <Agence /> } />
        <Route path='/projects' element={ <Projects /> } />
      </Routes>
    </div>
  )
}

export default App
