import { MessageCircle } from 'lucide-react'
import InstagramIcon from './InstagramIcon.tsx'
import { siteConfig } from '../config/siteConfig'

const footerLinks = [
  { href: '#about', label: 'Facility' },
  { href: '#classes', label: 'Programs' },
  { href: '#schedule', label: 'Schedule' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div className="footer-brand-col">
            <a href="#home" className="brand">
              <span className="brand-24">{siteConfig.brand.wordmarkPrefix}</span>
              <span className="brand-name">{siteConfig.brand.wordmarkSuffix}</span>
            </a>
            <p className="footer-address">{siteConfig.address}</p>
          </div>

          <nav className="footer-links" aria-label="Footer navigation">
            {footerLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="footer-bottom-row">
          <p className="footer-bottom">
            © {new Date().getFullYear()} {siteConfig.footer.copyrightName} ·{' '}
            {siteConfig.footer.madeIn}
          </p>

          <div className="social-row">
            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="social-text-link"
            >
              <InstagramIcon size={16} />
              <span>@{siteConfig.contact.instagramHandle}</span>
            </a>
            <a
              href={`https://wa.me/${siteConfig.contact.whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="social-text-link"
            >
              <MessageCircle size={16} />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
