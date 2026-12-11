import { useState } from 'react'
import { Star, ExternalLink } from 'lucide-react'
import InstagramIcon from './InstagramIcon.tsx'
import { siteConfig, type InstagramHighlight } from '../config/siteConfig'

function InstagramTile({ item }: { item: InstagramHighlight }) {
  const [imgFailed, setImgFailed] = useState(false)

  return (
    <a
      href={siteConfig.contact.instagramUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="ig-tile"
    >
      <div className="ig-tile-media">
        {!imgFailed && (
          <img
            src={item.image}
            alt={item.imageAlt}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
          />
        )}
      </div>
      <div className="ig-tile-body">
        <span className="ig-tile-meta">{item.category}</span>
        <p className="ig-tile-caption">{item.caption}</p>
      </div>
    </a>
  )
}

export default function SocialProof() {
  const { socialProof } = siteConfig

  return (
    <section className="section" id="community">
      <div className="container">
        <div className="instagram-showcase" data-reveal>
          <div className="instagram-header-row">
            <div>
              <p className="instagram-handle-kicker">
                <InstagramIcon size={16} />
                <span>Official Instagram</span>
              </p>
              <h3>{socialProof.instagramTitle}</h3>
              <p>{socialProof.instagramDesc}</p>
            </div>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <InstagramIcon size={16} />
              <span>Follow on Instagram</span>
              <ExternalLink size={15} />
            </a>
          </div>

          <div className="instagram-grid">
            {socialProof.instagramHighlights.map((item) => (
              <InstagramTile key={item.id} item={item} />
            ))}
          </div>
        </div>

        <div className="rating-strip">
          <div>
            <p className="section-kicker">{socialProof.tag}</p>
            <h2 className="section-title">Indore Member Reviews</h2>
          </div>

          <div className="rating-summary">
            <div className="stars" aria-label={`${socialProof.ratingValue} out of 5 stars`}>
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={16} className="star-filled" aria-hidden="true" />
              ))}
            </div>
            <span>
              <strong>{socialProof.ratingValue} / 5</strong> · {socialProof.reviewCount}
            </span>
          </div>
        </div>

        <div className="testimonials-grid" data-reveal>
          {socialProof.testimonials.map((item, idx) => (
            <article key={idx} className="testimonial-card">
              <div>
                <p className="testimonial-outcome">
                  {item.achievement} · {item.tag}
                </p>
                <p className="testimonial-text">&ldquo;{item.quote}&rdquo;</p>
              </div>
              <div className="testimonial-footer">
                <h4 className="testimonial-author">{item.name}</h4>
                <p className="testimonial-role">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
