import { useMemo, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconCalendar, IconInfo, IconUsers } from '../components/Icons.jsx'

function toISODate(date) {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export default function HomeworkFinalize() {
  const navigate = useNavigate()
  const batches = useMemo(
    () => [
      { id: 'a', name: 'Batch A', time: '4:00 PM - 5:00 PM' },
      { id: 'b', name: 'Batch B', time: '5:00 PM - 6:00 PM' },
      { id: 'c', name: 'Batch C', time: '6:00 AM - 7:00 AM' },
    ],
    [],
  )

  const dateInputRef = useRef(null)
  const [selectedBatch, setSelectedBatch] = useState('a')
  const [targetDate, setTargetDate] = useState(() => toISODate(new Date('2023-10-27T00:00:00')))

  return (
    <div className="finPage">
      <header className="finTop">
        <Link className="finBack" to="/homework/select-questions" aria-label="Back">
          <IconArrowLeft />
        </Link>
        <div>
          <div className="finTitle">Finalize Assignment Details</div>
          <div className="finSub">Configure your assignment settings before publishing.</div>
        </div>
      </header>

      <div className="finBody">
        <div className="finSectionTitle">1. SELECT BATCH</div>

        <div className="finBatchList">
          {batches.map((b) => {
            const on = selectedBatch === b.id
            return (
              <button
                key={b.id}
                type="button"
                className={`finBatchCard ${on ? 'isOn' : ''}`}
                onClick={() => setSelectedBatch(b.id)}
              >
                <div className={`finBatchIcon ${on ? 'isOn' : ''}`} aria-hidden="true">
                  <IconUsers />
                </div>
                <div className="finBatchText">
                  <div className="finBatchName">{b.name}</div>
                  <div className="finBatchTime">{b.time}</div>
                </div>
                <div className={`finRadio ${on ? 'isOn' : ''}`} aria-hidden="true" />
              </button>
            )
          })}
        </div>

        <div className="finSectionTitle finMt">2. SET TARGET DATE</div>

        <div
          className="finDateWrap"
          role="button"
          tabIndex={0}
          onClick={() => {
            const el = dateInputRef.current
            if (!el) return
            if (typeof el.showPicker === 'function') el.showPicker()
            else el.focus()
          }}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              const el = dateInputRef.current
              if (!el) return
              if (typeof el.showPicker === 'function') el.showPicker()
              else el.focus()
            }
          }}
        >
          <span className="finCalIcon" aria-hidden="true">
            <IconCalendar />
          </span>
          <input
            ref={dateInputRef}
            className="finDateInput"
            type="date"
            value={targetDate}
            onChange={(e) => setTargetDate(e.target.value)}
          />
          <span className="finCalMini" aria-hidden="true">
            <IconCalendar />
          </span>
        </div>

        <div className="finHint">
          <span className="finHintIcon" aria-hidden="true">
            <IconInfo />
          </span>
          <span>Students will see this as the deadline for submission.</span>
        </div>
      </div>

      <footer className="finBottom">
        <button className="finCancel" type="button" onClick={() => navigate('/homework/upload')}>
          Cancel
        </button>
        <button className="finConfirm" type="button" onClick={() => navigate('/homework/success')}>
          Confirm Assignment
        </button>
      </footer>
    </div>
  )
}

