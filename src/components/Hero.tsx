import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import InstagramIcon from './InstagramIcon.tsx'
import { siteConfig } from '../config/siteConfig'

interface HeroProps {
  onOpenModal: () => void
}

export default function Hero({ onOpenModal }: HeroProps) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <section id="home" className="hero-section">
      <div className="hero-media" aria-hidden="true">
        {!imgFailed && (
          <img
            src={siteConfig.hero.image}
            alt={siteConfig.hero.imageAlt}
            className="hero-bg-img"
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        )}
        <div className="hero-scrim" />
      </div>

      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-kicker-accent">@{siteConfig.instagramHandle}</span>
            <span>{siteConfig.hero.kicker}</span>
          </p>

          <h1 className="hero-title">
            {siteConfig.hero.headline.map((line, idx) =>
              line.highlight ? (
                <span key={idx} className="highlight">
                  {line.text}
                </span>
              ) : (
                <span key={idx}>{line.text}</span>
              )
            )}
          </h1>

          <p className="hero-desc">{siteConfig.hero.desc}</p>

          <div className="hero-actions">
            <button type="button" className="btn btn-primary btn-lg" onClick={onOpenModal}>
              <span>{siteConfig.hero.primaryCta}</span>
              <ArrowRight size={18} />
            </button>

            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-lg"
            >
              <InstagramIcon size={17} />
              <span>{siteConfig.hero.secondaryCta}</span>
            </a>
          </div>

          {siteConfig.hero.microCopy && (
            <p className="hero-microcopy">{siteConfig.hero.microCopy}</p>
          )}
        </div>

        <div className="hero-stats-strip">
          {siteConfig.hero.stats.map((stat) => {
            const formatted = stat.value.toLocaleString('en-US', {
              minimumFractionDigits: stat.decimals || 0,
              maximumFractionDigits: stat.decimals || 0,
            })
            return (
              <div key={stat.label} className="stat-cell">
                <span className="stat-number">
                  {formatted}
                  {stat.suffix}
                </span>
                <span className="stat-label">{stat.label}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
