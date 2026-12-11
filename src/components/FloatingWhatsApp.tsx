import { MessageCircle } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

export default function FloatingWhatsApp() {
  const directWaUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Hi ${siteConfig.fullName}! I found you via @${siteConfig.instagramHandle} and would like to know more about membership and a free 1-day trial pass.`
  )}`

  return (
    <a
      href={directWaUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      aria-label="Chat with 24 Fitness Indore on WhatsApp"
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span className="floating-wa-label">WhatsApp Us</span>
    </a>
  )
}
