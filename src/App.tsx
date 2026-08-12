import { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import HeroForm from './components/HeroForm'
import Barrios from './components/Barrios'
import BioProposals from './components/BioProposals'
import Footer from './components/Footer'
import WhatsAppFAB from './components/WhatsAppFAB'

export default function App() {
  const [headerVisible, setHeaderVisible] = useState(true)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const onScroll = () => {
      const current = window.scrollY
      setHeaderVisible(current < 60 || current < lastScrollY.current)
      lastScrollY.current = current
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#FAFAFA', color: '#1D1D1B' }}>
      <Header visible={headerVisible} />
      <main>
        <HeroForm />
        <Barrios />
        <BioProposals />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  )
}
