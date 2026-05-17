import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { Cursor } from './components/Cursor'
import { LoadingScreen } from './components/LoadingScreen'
import { Navbar } from './components/Navbar'
import { PetalsCanvas } from './components/PetalsCanvas'
import { SectionDivider } from './components/SectionDivider'
import { AboutSection } from './components/sections/AboutSection'
import { ContactSection } from './components/sections/ContactSection'
import { FeaturedSection } from './components/sections/FeaturedSection'
import { GallerySection } from './components/sections/GallerySection'
import { HeroSection } from './components/sections/HeroSection'
import { TestimonialsSection } from './components/sections/TestimonialsSection'

function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 950)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <div className="relative min-h-svh">
      <LoadingScreen show={loading} />
      <Cursor />
      <PetalsCanvas />
      <Navbar />

      <AnimatePresence mode="wait">
        {!loading ? (
          <motion.main
            key="page"
            className="relative z-10"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, ease: [0.21, 0.8, 0.22, 1] }}
          >
            <HeroSection />
            <SectionDivider />
            <AboutSection />
            <SectionDivider flip />
            <FeaturedSection />
            <SectionDivider />
            <GallerySection />
            <SectionDivider flip />
            <TestimonialsSection />
            <SectionDivider />
            <ContactSection />
          </motion.main>
        ) : null}
      </AnimatePresence>
    </div>
  )
}

export default App
