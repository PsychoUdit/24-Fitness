import { useState } from 'react'
import { Clock, ArrowRight } from 'lucide-react'
import { siteConfig } from '../config/siteConfig'

interface ScheduleProps {
  onOpenModal: (className?: string) => void
}

const days = siteConfig.schedule.days

export default function Schedule({ onOpenModal }: ScheduleProps) {
  const [selectedDay, setSelectedDay] = useState(days[0])
  const currentList = siteConfig.schedule.timetable[selectedDay] || []

  return (
    <section id="schedule" className="section">
      <div className="container">
        <div className="section-header-split">
          <div className="section-header-copy">
            <p className="section-kicker">{siteConfig.schedule.tag}</p>
            <h2 className="section-title">{siteConfig.schedule.title}</h2>
            <p className="section-subtitle">{siteConfig.schedule.subtitle}</p>
          </div>

          <div className="schedule-day-tabs" role="tablist" aria-label="Select day of week">
            {days.map((day) => (
              <button
                key={day}
                type="button"
                role="tab"
                aria-selected={selectedDay === day}
                className={`day-tab-btn ${selectedDay === day ? 'active' : ''}`}
                onClick={() => setSelectedDay(day)}
              >
                {day}
              </button>
            ))}
          </div>
        </div>

        <div className="schedule-table-wrap">
          {currentList.map((item, idx) => (
            <div key={`${selectedDay}-${idx}`} className="schedule-row">
              <div className="schedule-time-box">
                <Clock size={15} aria-hidden="true" />
                <span>{item.time}</span>
              </div>

              <div className="schedule-info">
                <h3>{item.name}</h3>
                <div className="schedule-meta-sub">
                  <span>{item.trainer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="schedule-meta-category">{item.category}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn btn-outline btn-sm"
                onClick={() => onOpenModal(`${item.name} (${selectedDay} · ${item.time})`)}
              >
                <span>Reserve Trial Slot</span>
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        <p className="schedule-floor-note">{siteConfig.schedule.floorNote}</p>
      </div>
    </section>
  )
}
