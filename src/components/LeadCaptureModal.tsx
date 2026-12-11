import { useState, useEffect } from 'react'
import { X, CheckCircle2, MessageSquare, ArrowRight } from 'lucide-react'
import { siteConfig, buildWhatsAppLeadUrl } from '../config/siteConfig'

interface LeadCaptureModalProps {
  isOpen: boolean
  onClose: () => void
  initialPlan?: string
  initialClass?: string
}

export default function LeadCaptureModal({
  isOpen,
  onClose,
  initialPlan = '',
  initialClass = '',
}: LeadCaptureModalProps) {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [goal, setGoal] = useState('Fat Loss & Toning')
  const [preferredTime, setPreferredTime] = useState('Evening (5:00 PM - 10:00 PM)')
  const [plan, setPlan] = useState(initialPlan)
  const [error, setError] = useState('')
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null)

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
      setPlan(initialPlan)
      setError('')
      setSubmittedUrl(null)
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, initialPlan, initialClass])

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  const contextLabel = initialClass
    ? `Selected Session: ${initialClass}`
    : plan
      ? `Selected Plan: ${plan}`
      : `Location: ${siteConfig.landmark}`

  const handleSubmit = (e: React.FormEvent) => {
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

    const fullPlanDescription = initialClass
      ? `Trial for Class: ${initialClass}`
      : plan || '1-Day Free Trial Pass'

    const waUrl = buildWhatsAppLeadUrl({
      name,
      phone: cleanPhone,
      goal,
      preferredTime,
      plan: fullPlanDescription,
    })

    setSubmittedUrl(waUrl)
  }

  return (
    <div
      className="lead-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lead-modal-title"
      onClick={onClose}
    >
      <div className="lead-modal-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lead-modal-close"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {!submittedUrl ? (
          <>
            <div className="lead-modal-header">
              <p className="form-panel-kicker">24 Fitness · Pipliyahana, Indore</p>
              <h2 id="lead-modal-title">Book Your Free 1-Day Trial</h2>
              <p className="lead-modal-subtitle">
                Train on our floor, meet the coaches, and test any class with zero upfront fees.
              </p>
              <p className="lead-modal-context">{contextLabel}</p>
            </div>

            {error && (
              <div className="lead-modal-error" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="lead-form" noValidate>
              <div className="form-group">
                <label htmlFor="lead-name">Full Name</label>
                <input
                  id="lead-name"
                  type="text"
                  placeholder="e.g. Rahul Sharma"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="lead-phone">Mobile / WhatsApp Number</label>
                <div className="phone-input-wrap">
                  <span className="country-code">+91</span>
                  <input
                    id="lead-phone"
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
                  <label htmlFor="lead-goal">Primary Goal</label>
                  <select id="lead-goal" value={goal} onChange={(e) => setGoal(e.target.value)}>
                    <option value="Fat Loss & Toning">Fat Loss &amp; Toning</option>
                    <option value="Muscle & Strength Building">Muscle &amp; Strength</option>
                    <option value="Beginner Strength Training">Beginner Strength</option>
                    <option value="General Fitness">General Fitness</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="lead-time">Preferred Time</label>
                  <select
                    id="lead-time"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                  >
                    <option value="Morning (6:00 AM - 10:00 AM)">Morning (6 - 10 AM)</option>
                    <option value="Afternoon (12:00 PM - 4:00 PM)">Afternoon (12 - 4 PM)</option>
                    <option value="Evening (5:00 PM - 10:00 PM)">Evening (5 - 10 PM)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-lg w-full">
                <span>Prepare WhatsApp Pass</span>
                <ArrowRight size={17} />
              </button>

              <p className="form-guarantee-note">
                100% Free Visit · Instant confirmation via WhatsApp
              </p>
            </form>
          </>
        ) : (
          <div className="lead-success-state">
            <CheckCircle2 size={44} className="icon-success" aria-hidden="true" />
            <h3>Trial Pass Ready</h3>
            <p>
              Tap below to send your pre-filled trial pass message directly to our Pipliyahana
              WhatsApp desk.
            </p>

            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-lg w-full"
            >
              <MessageSquare size={18} />
              <span>Open in WhatsApp</span>
            </a>

            <button type="button" className="btn-secondary-link" onClick={onClose}>
              Back to Website
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
