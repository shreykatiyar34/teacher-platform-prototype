import { useNavigate } from 'react-router-dom'
import { IconCheck, IconDoc } from '../components/Icons.jsx'

function ProgressBar({ value }) {
  return (
    <div className="resBar">
      <div className="resBarFill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

export default function Results() {
  const navigate = useNavigate()
  const cards = [
    {
      date: '14TH JUNE, 2026',
      title: 'Quadratic Equations',
      batch: 'BATCH 7PM–8PM',
      label: 'On-time submissions',
      right: '11 of 15',
      progress: (11 / 15) * 100,
      cta: { type: 'primary', label: 'Review Now →' },
    },
    {
      date: '15TH JUNE, 2026',
      title: 'Quadratic Equations',
      batch: 'BATCH 8PM–9PM',
      label: 'Current Submissions',
      right: '3 of 20',
      progress: (3 / 20) * 100,
      cta: { type: 'disabled', label: 'Review Now' },
    },
    {
      date: '12TH JUNE, 2026',
      title: 'Polynomials',
      batch: 'BATCH 7PM–8PM',
      label: 'On-time submissions',
      right: '15 of 15 (100%)',
      progress: 100,
      cta: { type: 'reviewed', label: 'Reviewed' },
    },
    {
      date: '14TH JUNE, 2026',
      title: 'Real Numbers',
      batch: 'BATCH 7PM–8PM',
      label: 'On-time submissions',
      right: '10 of 15',
      progress: (10 / 15) * 100,
      cta: { type: 'reviewed', label: 'Reviewed' },
    },
  ]

  return (
    <div className="resPage">
      <div className="resGrid">
        <section className="resLeft">
          <div className="resHeader">
            <div className="resTitle">Homework Results</div>
            <div className="resSub">Track and review student progress across all batches.</div>
          </div>

          <div className="resCardList">
            {cards.map((c) => (
              <div key={`${c.date}-${c.title}-${c.batch}`} className="resCard">
                <div className="resCardTop">
                  <div>
                    <div className="resDate">{c.date}</div>
                    <div className="resTopic">{c.title}</div>
                  </div>
                  <div className="resBatchPill">{c.batch}</div>
                </div>

                <div className="resMetricRow">
                  <div className="resMetricLabel">{c.label}</div>
                  <div className="resMetricRight">{c.right}</div>
                </div>

                <ProgressBar value={c.progress} />

                {c.cta.type === 'primary' ? (
                  <button
                    className="resBtn resBtnPrimary"
                    type="button"
                    onClick={() => navigate('/results/review')}
                  >
                    {c.cta.label}
                  </button>
                ) : null}

                {c.cta.type === 'disabled' ? (
                  <button className="resBtn resBtnDisabled" type="button" disabled>
                    {c.cta.label}
                  </button>
                ) : null}

                {c.cta.type === 'reviewed' ? (
                  <div className="resReviewed">
                    <span className="resReviewedIcon" aria-hidden="true">
                      <IconCheck />
                    </span>
                    {c.cta.label}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <aside className="resRight">
          <div className="resSideTitle">Summary</div>

          <div className="resSideCard">
            <div className="resSideKicker">PENDING REVIEWS</div>
            <div className="resSideBig">
              <span className="resSideNum">04</span> <span className="resSideUnit">topics</span>
            </div>
          </div>

          <div className="resSideCard">
            <div className="resSideKicker">AVG. COMPLETION</div>
            <div className="resSideBig">
              <span className="resSideNum resSideNumGreen">82%</span>
            </div>
          </div>

          <div className="resUpcoming">
            <div className="resUpcomingTitle">Upcoming Deadlines</div>

            <div className="resUpcomingRow">
              <span className="resDot isOrange" aria-hidden="true" />
              <div className="resUpText">
                <div className="resUpName">Probability Basics</div>
                <div className="resUpMeta">Tomorrow, 10:00 PM</div>
              </div>
            </div>

            <div className="resUpcomingRow">
              <span className="resDot isTeal" aria-hidden="true" />
              <div className="resUpText">
                <div className="resUpName">Trigonometry Intro</div>
                <div className="resUpMeta">18th June, 2026</div>
              </div>
            </div>
          </div>

          <div className="resSpacer" aria-hidden="true" />

          <div className="resSideHint">
            <span className="resSideHintIcon" aria-hidden="true">
              <IconDoc />
            </span>
            <span>Tip: Tap “Review Now” to see flagged answers.</span>
          </div>
        </aside>
      </div>
    </div>
  )
}

