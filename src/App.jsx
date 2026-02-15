import React, { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Features from './components/Features'
import FixForward from './components/FixForward'
import Community from './components/Community'
import Footer from './components/Footer'
import BackgroundShapes from './components/BackgroundShapes'
import Lenis from 'lenis'

function App() {
    useEffect(() => {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            orientation: 'vertical',
            gestureOrientation: 'vertical',
            smoothWheel: true,
            wheelMultiplier: 1,
            touchMultiplier: 2,
        })

        function raf(time) {
            lenis.raf(time)
            requestAnimationFrame(raf)
        }

        requestAnimationFrame(raf)

        return () => {
            lenis.destroy()
        }
    }, [])

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-accent/30 relative overflow-x-hidden">
            <BackgroundShapes />
            <Navbar />
            <main>
                <Hero />
                <About />
                <Features />
                <FixForward />
                <Community />
            </main>
            <Footer />
        </div>
    )
}

export default App
