import React from 'react'
import Navbar from './common components/navbar'
import Home from './pages/homepage/home'
import Footer from './common components/footer'

const App = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-brand-cyan/20 selection:text-brand-teal flex flex-col">
      {/* High-Fidelity Navbar */}
      <Navbar />

      {/* Main Pages Container */}
      <main className="flex-grow pt-24">
        <Home />
      </main>

      {/* High-Fidelity Footer */}
      <Footer />
    </div>
  )
}

export default App