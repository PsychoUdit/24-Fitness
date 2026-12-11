import { useState } from 'react'
import { siteConfig, type FacilityZone } from '../config/siteConfig'

function ZoneCard({ zone }: { zone: FacilityZone }) {
  const [imgError, setImgError] = useState(false)

  return (
    <article className="zone-card">
      <div className="zone-card-media" aria-hidden="true">
        {!imgError && (
          <img
            src={zone.image}
            alt={zone.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
          />
        )}
        <div className="zone-card-scrim" />
      </div>
      <div className="zone-card-body">
        <p className="zone-meta-line">
          <span className="zone-meta-index">{zone.index}.</span>
          <span>{zone.subtitle}</span>
        </p>
        <h3>{zone.title}</h3>
        <p>{zone.desc}</p>
      </div>
    </article>
  )
}

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="section-header-split">
          <div className="section-header-copy">
            <p className="section-kicker">{siteConfig.about.tag}</p>
            <h2 className="section-title">{siteConfig.about.title}</h2>
            <p className="section-subtitle">{siteConfig.about.subtitle}</p>
          </div>
          <a
            href={siteConfig.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Directions
          </a>
        </div>

        <div className="zones-bento" data-reveal>
          {siteConfig.about.zones.map((zone) => (
            <ZoneCard key={zone.id} zone={zone} />
          ))}
        </div>

        <div className="about-pillars" data-reveal>
          {siteConfig.about.benefits.map((point) => (
            <div className="pillar-item" key={point.id}>
              <span className="pillar-number">{point.index}.</span>
              <h3>{point.title}</h3>
              <p>{point.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
