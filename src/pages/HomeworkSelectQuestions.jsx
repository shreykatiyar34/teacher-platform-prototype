import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconUsers } from '../components/Icons.jsx'

export default function HomeworkSelectQuestions() {
  const navigate = useNavigate()
  const questions = useMemo(
    () => [
      { id: 'q1', label: 'QUESTION 1', prompt: 'Find the roots of the equation:', expr: '2x² - 7x + 3 = 0' },
      { id: 'q2', label: 'QUESTION 2', prompt: 'Find the roots of the equation:', expr: 'x² - 5x + 6 = 0' },
      { id: 'q3', label: 'QUESTION 3', prompt: 'Find the roots of the equation:', expr: '3x² + 2x - 1 = 0' },
      { id: 'q4', label: 'QUESTION 4', prompt: 'Find the roots of the equation:', expr: 'x² - 9 = 0' },
      { id: 'q5', label: 'QUESTION 5', prompt: 'Solve for x:', expr: 'x² + 2x - 8 = 0' },
    ],
    [],
  )

  const [selected, setSelected] = useState(() => new Set(['q1', 'q2']))

  const selectedCount = selected.size

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="qsPage">
      <header className="qsTop">
        <div className="qsTopLeft">
          <Link className="qsBack" to="/homework/review">
            <IconArrowLeft />
            <span>Back</span>
          </Link>
          <div className="qsTitle">Select Questions</div>
        </div>

        <div className="qsTopRight">
          <div className="qsStepMeta">STEP 3 OF 4</div>
          <div className="qsBars" aria-hidden="true">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className={`qsBar ${i < 3 ? 'isOn' : ''}`} />
            ))}
          </div>
        </div>
      </header>

      <div className="qsBody">
        <div className="qsIntroTitle">Review and select the questions to assign.</div>
        <div className="qsIntroSub">Our AI has extracted 5 questions from your uploads.</div>

        <div className="qsList">
          {questions.map((q, idx) => {
            const isOn = selected.has(q.id)
            const isDim = idx >= 2 && !isOn
            return (
              <button
                key={q.id}
                type="button"
                className={`qsCard ${isOn ? 'isSelected' : ''} ${isDim ? 'isDim' : ''}`}
                onClick={() => toggle(q.id)}
              >
                <div className="qsCardTop">
                  <div className="qsQLabel">{q.label}</div>
                  <div className={`qsCircle ${isOn ? 'isOn' : ''}`} aria-hidden="true" />
                </div>
                <div className="qsPrompt">{q.prompt}</div>
                <div className="qsExpr">{q.expr}</div>
              </button>
            )
          })}
        </div>
      </div>

      <footer className="qsBottom">
        <button className="qsCta" type="button" onClick={() => navigate('/homework/finalize')}>
          <span className="qsCtaIcon" aria-hidden="true">
            <IconUsers />
          </span>
          Assign to Students ({selectedCount} Selected)
        </button>
      </footer>
    </div>
  )
}

