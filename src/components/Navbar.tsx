import { useEffect, useState } from 'react'
import { siteConfig } from '../config/siteConfig'

interface NavbarProps {
  onOpenModal: () => void
}

const links = [
  { href: '#about', label: 'Facility' },
  { href: '#classes', label: 'Programs' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export default function Navbar({ onOpenModal }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleBookClick = () => {
    setOpen(false)
    onOpenModal()
  }

  return (
    <header className={`site-nav ${scrolled ? 'scrolled' : ''}`}>
      <div className="container nav-inner">
        <a href="#home" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-24">{siteConfig.brand.wordmarkPrefix}</span>
          <span className="brand-name">{siteConfig.brand.wordmarkSuffix}</span>
        </a>

        <nav className="nav-links" aria-label="Primary navigation">
          {links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-cta-zone">
          <button type="button" className="btn btn-primary nav-cta" onClick={handleBookClick}>
            Book Free Trial
          </button>
        </div>

        <button
          type="button"
          className={`hamburger ${open ? 'open' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <div className={`mobile-drawer ${open ? 'open' : ''}`}>
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={() => setOpen(false)}>
            {link.label}
          </a>
        ))}
        <button type="button" className="btn btn-primary" onClick={handleBookClick}>
          Book Free Trial
        </button>
      </div>
    </header>
  )
}