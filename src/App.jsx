import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero"



function App() {

  return (
    <>
       <div className="min-h-screen flex flex-col bg-gradient-to-br from-surface via-surface-glow to-surface-leaf text-on-surface font-body antialiased">
      <Navbar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 md:px-12 py-8 flex flex-col gap-10">
        <Hero />
      </main>
    </div>
    </>
  )
}

export default App
