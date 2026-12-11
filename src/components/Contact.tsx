import { useState } from 'react'
import {
  MapPin,
  Phone,
  MessageSquare,
  Clock,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
} from 'lucide-react'
import InstagramIcon from './InstagramIcon.tsx'
import { siteConfig, buildWhatsAppLeadUrl } from '../config/siteConfig'

export default function Contact() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [preferredTime, setPreferredTime] = useState('Evening (5:00 PM - 10:00 PM)')
  const [goal, setGoal] = useState('Fat Loss & Toning')
  const [submitted, setSubmitted] = useState(false)
  const [waLink, setWaLink] = useState('')
  const [error, setError] = useState('')

  const handleInlineSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (!name.trim()) {
      setError('Please enter your full name.')
      return
    }

    const cleanPhone = phone.replace(/\D/g, '')
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    setError('')

    const url = buildWhatsAppLeadUrl({
      name,
      phone: cleanPhone,
      goal,
      preferredTime,
      plan: '1-Day Free Trial Pass (Pipliyahana Center)',
    })

    setWaLink(url)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header-split">
          <div className="section-header-copy">
            <p className="section-kicker">Location &amp; Trial</p>
            <h2 className="section-title">Visit 24 Fitness, Pipliyahana</h2>
          </div>
        </div>

        <div className="contact-grid">
          <div className="contact-info-panel">
            <h3>Find Us</h3>
            <p className="info-lead">Behind Zodiac Mall, Scheme No. 140, Indore.</p>

            <div className="contact-detail-items">
              <div className="detail-item">
                <div className="detail-icon-box" aria-hidden="true">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4>Address</h4>
                  <p>{siteConfig.address}</p>
                  <a
                    href={siteConfig.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="map-link"
                  >
                    <span>Google Maps</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon-box" aria-hidden="true">
                  <Clock size={18} />
                </div>
                <div>
                  <h4>Hours</h4>
                  <p>{siteConfig.hours.floor}</p>
                  <p>{siteConfig.hours.staff}</p>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon-box" aria-hidden="true">
                  <Phone size={18} />
                </div>
                <div>
                  <h4>Contact</h4>
                  <p className="detail-phone-line">
                    {siteConfig.displayPhone} · {siteConfig.altPhone}
                  </p>
                  <div className="quick-action-buttons">
                    <a href={`tel:${siteConfig.phoneTel}`} className="btn btn-outline btn-sm">
                      Call
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.whatsappNumber}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-whatsapp btn-sm"
                    >
                      <MessageSquare size={14} />
                      <span>WhatsApp</span>
                    </a>
                    <a
                      href={siteConfig.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                    >
                      <InstagramIcon size={14} />
                      <span>Instagram</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-form-panel">
            {!submitted ? (
              <>
                <div className="form-panel-header">
                  <p className="form-panel-kicker">Free 1-Day Pass</p>
                  <h3>Book Your Trial</h3>
                </div>

                {error && (
                  <div className="lead-modal-error" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleInlineSubmit} className="inline-lead-form" noValidate>
                  <div className="form-group">
                    <label htmlFor="contact-name">Full Name</label>
                    <input
                      id="contact-name"
                      type="text"
                      placeholder="e.g. Amit Patel"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-phone">Mobile / WhatsApp Number</label>
                    <div className="phone-input-wrap">
                      <span className="country-code">+91</span>
                      <input
                        id="contact-phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder="9876543210"
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/[^\d]/g, ''))}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-goal">Fitness Goal</label>
                      <select
                        id="contact-goal"
                        value={goal}
                        onChange={(e) => setGoal(e.target.value)}
                      >
                        <option value="Fat Loss & Toning">Fat Loss &amp; Toning</option>
                        <option value="Muscle & Strength Building">Muscle &amp; Strength</option>
                        <option value="Beginner Strength Training">Beginner Strength</option>
                        <option value="General Fitness">General Fitness</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label htmlFor="contact-time">Preferred Visit Time</label>
                      <select
                        id="contact-time"
                        value={preferredTime}
                        onChange={(e) => setPreferredTime(e.target.value)}
                      >
                        <option value="Morning (6:00 AM - 10:00 AM)">Morning (6 - 10 AM)</option>
                        <option value="Afternoon (12:00 PM - 4:00 PM)">
                          Afternoon (12 - 4 PM)
                        </option>
                        <option value="Evening (5:00 PM - 10:00 PM)">Evening (5 - 10 PM)</option>
                      </select>
                    </div>
                  </div>

                  <button type="submit" className="btn btn-primary btn-lg w-full">
                    <span>Generate WhatsApp Trial Pass</span>
                    <ArrowRight size={17} />
                  </button>

                  <p className="form-guarantee-note">
                    Zero payment required · Pay in person only if you join after your trial
                  </p>
                </form>
              </>
            ) : (
              <div className="lead-success-state">
                <CheckCircle2 size={44} className="icon-success" aria-hidden="true" />
                <h3>Your Trial Pass Message Is Ready</h3>
                <p>
                  Tap the button below to send your pre-filled booking details to the 24 Fitness
                  Pipliyahana desk on WhatsApp.
                </p>
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-lg w-full"
                >
                  <MessageSquare size={18} />
                  <span>Send Trial Pass on WhatsApp</span>
                </a>
                <button
                  type="button"
                  className="btn-secondary-link"
                  onClick={() => setSubmitted(false)}
                >
                  Edit Details
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}