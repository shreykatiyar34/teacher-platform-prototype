import { Link, useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconBell, IconChevronRight, IconCheck } from '../components/Icons.jsx'

export default function ResultsReview() {
  const navigate = useNavigate()
  const students = [
    { initials: 'RG', name: 'Ravi G.', score: '14/20', tone: 'indigo' },
    { initials: 'AS', name: 'Aruna S.', score: '4/20', tone: 'mint' },
    { initials: 'PV', name: 'Piyush V.', score: '19/20', tone: 'amber' },
  ]

  return (
    <div className="revPage">
      <header className="revTop">
        <div className="revTopLeft">
          <Link className="revBack" to="/results" aria-label="Back">
            <IconArrowLeft />
          </Link>
          <div>
            <div className="revTitle">Review</div>
            <div className="revMeta">
              <span>14th June, 2026</span>
              <span className="revDot" aria-hidden="true">
                •
              </span>
              <span className="revMetaStrong">Batch 7PM–8PM</span>
              <span className="revDot" aria-hidden="true">
                •
              </span>
              <span>Quadratic Equations</span>
            </div>
          </div>
        </div>

        <div className="revTopRight">
          <button className="revIconBtn" type="button" aria-label="Notifications">
            <IconBell />
          </button>
          <div className="revAvatar" aria-label="User">
            JD
          </div>
        </div>
      </header>

      <div className="revBody">
        <div className="revList">
          {students.map((s) => (
            <div
              key={s.name}
              className="revCard"
              role="button"
              tabIndex={0}
              onClick={() => {
                if (s.initials === 'RG') navigate('/results/review/ravi')
              }}
              onKeyDown={(e) => {
                if ((e.key === 'Enter' || e.key === ' ') && s.initials === 'RG') {
                  e.preventDefault()
                  navigate('/results/review/ravi')
                }
              }}
            >
              <div className="revCardRow">
                <div className={`revInitials tone-${s.tone}`}>{s.initials}</div>
                <div className="revStudent">
                  <div className="revName">{s.name}</div>
                  <div className="revScore">
                    Score: <span className="revScoreVal">{s.score}</span>
                  </div>
                </div>
                <div className="revChevron" aria-hidden="true">
                  <IconChevronRight />
                </div>
              </div>

              <button className="revEvalBtn" type="button" onClick={(e) => e.stopPropagation()}>
                View Question by Question Evaluation
              </button>
            </div>
          ))}
        </div>
      </div>

      <footer className="revBottom">
        <label className="revAck">
          <input className="revChk" type="checkbox" />
          <span>I have reviewed all the submissions and provided feedback wherever necessary.</span>
        </label>

        <button className="revComplete" type="button">
          Complete Review
          <span className="revCompleteIcon" aria-hidden="true">
            <IconCheck />
          </span>
        </button>
      </footer>
    </div>
  )
}

