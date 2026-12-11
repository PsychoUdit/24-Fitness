import { useState } from 'react'
import Navbar from '../components/Navbar.tsx'
import Hero from '../components/Hero.tsx'
import About from '../components/About.tsx'
import Classes from '../components/Classes.tsx'
import Schedule from '../components/Schedule.tsx'
import Pricing from '../components/Pricing.tsx'
import SocialProof from '../components/SocialProof.tsx'
import Contact from '../components/Contact.tsx'
import Footer from '../components/Footer.tsx'
import BackToTop from '../components/BackToTop.tsx'
import FloatingWhatsApp from '../components/FloatingWhatsApp.tsx'
import LeadCaptureModal from '../components/LeadCaptureModal.tsx'

export interface TrialModalOptions {
  className?: string
  plan?: string
}

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)
  const [modalClass, setModalClass] = useState('')
  const [modalPlan, setModalPlan] = useState('')

  const openModal = (options?: TrialModalOptions | string) => {
    if (typeof options === 'string') {
      setModalClass(options)
      setModalPlan('')
    } else {
      setModalClass(options?.className || '')
      setModalPlan(options?.plan || '')
    }
    setModalOpen(true)
  }

  return (
    <>
      <Navbar onOpenModal={() => openModal()} />
      <main>
        <Hero onOpenModal={() => openModal()} />
        <About />
        <Classes onOpenModal={(className) => openModal({ className })} />
        <Schedule onOpenModal={(className) => openModal({ className })} />
        <Pricing onOpenModal={(plan) => openModal({ plan })} />
        <SocialProof />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
      <FloatingWhatsApp />
      <LeadCaptureModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialClass={modalClass}
        initialPlan={modalPlan}
      />
    </>
  )
}
