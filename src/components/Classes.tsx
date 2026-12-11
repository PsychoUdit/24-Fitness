import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

interface ClassesProps {
  onOpenModal: (className: string) => void
}

export default function Classes({ onOpenModal }: ClassesProps) {
  const [activeCategory, setActiveCategory] = useState(siteConfig.classes.categories[0])

  const filteredClasses =
    activeCategory === 'All'
      ? siteConfig.classes.items
      : siteConfig.classes.items.filter((cls) => cls.category === activeCategory)

  return (
    <section id="classes" className="section section-alt">
      <div className="container">
        <div className="section-header-split">
          <div className="section-header-copy">
            <p className="section-kicker">{siteConfig.classes.tag}</p>
            <h2 className="section-title">{siteConfig.classes.title}</h2>
            <p className="section-subtitle">{siteConfig.classes.subtitle}</p>
          </div>

          <div className="filter-segmented" role="tablist" aria-label="Filter training programs">
            {siteConfig.classes.categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-tab ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="card-grid">
          {filteredClasses.map((cls) => (
            <article className="program-card" key={cls.name}>
              <div>
                <div className="program-meta-line">
                  {cls.category && <span className="program-meta-accent">{cls.category}</span>}
                  {cls.duration && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{cls.duration}</span>
                    </>
                  )}
                  {cls.level && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{cls.level}</span>
                    </>
                  )}
                </div>
                <h3>{cls.name}</h3>
                <p>{cls.desc}</p>
              </div>

              <div className="program-card-action">
                <span className="testimonial-role">{cls.intensity}</span>
                <button
                  type="button"
                  className="text-action-btn"
                  onClick={() => onOpenModal(cls.name)}
                >
                  <span>Book Trial Class</span>
                  <ArrowRight size={15} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
