import { Check, MessageCircle } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

interface PricingProps {
  onOpenModal: (planName: string) => void
}

function waLink(message: string) {
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodeURIComponent(message)}`
}

export default function Pricing({ onOpenModal }: PricingProps) {
  const { plans } = siteConfig.pricing

  return (
    <section id="pricing" className="section section-alt">
      <div className="container">
        <div className="section-header-split">
          <div className="section-header-copy">
            <p className="section-kicker">{siteConfig.pricing.tag}</p>
            <h2 className="section-title">{siteConfig.pricing.title}</h2>
            <p className="section-subtitle">{siteConfig.pricing.subtitle}</p>
          </div>
          <a
            href={waLink('Hi 24 Fitness Pipliyahana, could you share current membership offers?')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <MessageCircle size={16} />
            <span>Ask About Seasonal Offers</span>
          </a>
        </div>

        <div className="pricing-grid" data-reveal>
          {plans.map((plan) => (
            <article
              className={`plan-card ${plan.popular ? 'plan-popular' : ''}`}
              key={plan.name}
            >
              {plan.popular && <p className="plan-kicker">Recommended Choice</p>}
              <h3 className="plan-name">{plan.name}</h3>
              <p className="plan-price">
                {plan.price} <span className="plan-period">{plan.period}</span>
              </p>
              <p className="plan-tagline">{plan.tagline}</p>

              <ul className="plan-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={15} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => onOpenModal(plan.name)}
              >
                Book Free Trial for {plan.name.split(' ')[0]} Plan
              </button>
            </article>
          ))}
        </div>

        <p className="pricing-guarantee">{siteConfig.pricing.guarantee}</p>
      </div>
    </section>
  )
}
