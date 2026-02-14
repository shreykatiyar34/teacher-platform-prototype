import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconPlus } from '../components/Icons.jsx'
import easyImg from '../assets/difficulty/easy.png'
import mediumImg from '../assets/difficulty/medium.png'
import hardImg from '../assets/difficulty/hard.png'
import mixedImg from '../assets/difficulty/mixed.png'

export default function HomeworkGenerate() {
  const navigate = useNavigate()
  const [count, setCount] = useState(15)
  const [difficulty, setDifficulty] = useState('medium')
  const [marks, setMarks] = useState('2')

  const conceptChips = useMemo(
    () => [
      { id: 'standard', label: 'Standard Form', active: false, removable: true },
      { id: 'degree', label: 'Degree of Quadratic Equations', active: true, removable: true },
      { id: 'identify', label: 'Identifying Quadratic Equations', active: false, removable: false },
    ],
    [],
  )

  const [concepts, setConcepts] = useState(() => new Set(['degree']))

  const toggleConcept = (id) => {
    setConcepts((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const removeConcept = (id) => {
    setConcepts((prev) => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
  }

  return (
    <div className="genPage">
      <header className="genTop">
        <Link className="genBack" to="/homework" aria-label="Back">
          <IconArrowLeft />
          <span>Back</span>
        </Link>
      </header>

      <div className="genBody">
        <div className="genTitle">Generate Homework</div>
        <div className="genSub">Fine-tune the complexity and structure for your assignment.</div>

        <div className="genRow">
          <div className="genSection">
            <div className="genLabel">NUMBER OF QUESTIONS</div>

            <div className="genSliderWrap">
              <input
                className="genSlider"
                type="range"
                min={1}
                max={50}
                value={count}
                onChange={(e) => setCount(Number(e.target.value))}
              />
              <div className="genTicks">
                <span>1</span>
                <span>25</span>
                <span>50</span>
              </div>
            </div>
          </div>

          <div className="genBigNum" aria-label={`Number of questions: ${count}`}>
            {count}
          </div>
        </div>

        <div className="genSection">
          <div className="genLabel">CONCEPTS</div>
          <div className="genChips">
            {conceptChips.map((c) => {
              const on = concepts.has(c.id)
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`genChip ${on ? 'isOn' : ''}`}
                  onClick={() => toggleConcept(c.id)}
                >
                  <span className="genChipText">{c.label}</span>
                  {c.removable && on ? (
                    <span
                      className="genChipX"
                      aria-label={`Remove ${c.label}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        removeConcept(c.id)
                      }}
                    >
                      ×
                    </span>
                  ) : null}
                </button>
              )
            })}

            <button className="genChipAdd" type="button" aria-label="Add concept">
              <span className="genChipAddCircle" aria-hidden="true">
                <IconPlus />
              </span>
            </button>
          </div>
        </div>

        <div className="genSection">
          <div className="genLabel">DIFFICULTY LEVEL</div>
          <div className="genTiles">
            <button
              type="button"
              className={`genTile ${difficulty === 'easy' ? 'isOn' : ''}`}
              onClick={() => setDifficulty('easy')}
            >
              <div className="genTileIcon" aria-hidden="true">
                <img className="genTileImg" src={easyImg} alt="" />
              </div>
              <div className="genTileText">Easy</div>
            </button>
            <button
              type="button"
              className={`genTile ${difficulty === 'medium' ? 'isOn' : ''}`}
              onClick={() => setDifficulty('medium')}
            >
              <div className="genTileIcon" aria-hidden="true">
                <img className="genTileImg" src={mediumImg} alt="" />
              </div>
              <div className="genTileText">Medium</div>
            </button>
            <button
              type="button"
              className={`genTile ${difficulty === 'hard' ? 'isOn' : ''}`}
              onClick={() => setDifficulty('hard')}
            >
              <div className="genTileIcon" aria-hidden="true">
                <img className="genTileImg" src={hardImg} alt="" />
              </div>
              <div className="genTileText">Hard</div>
            </button>
            <button
              type="button"
              className={`genTile ${difficulty === 'mixed' ? 'isOn' : ''}`}
              onClick={() => setDifficulty('mixed')}
            >
              <div className="genTileIcon" aria-hidden="true">
                <img className="genTileImg" src={mixedImg} alt="" />
              </div>
              <div className="genTileText">Mixed</div>
            </button>
          </div>
        </div>

        <div className="genSection">
          <div className="genLabel">MARKS DISTRIBUTION</div>
          <div className="genPills">
            <button
              type="button"
              className={`genPill ${marks === '1' ? 'isOn' : ''}`}
              onClick={() => setMarks('1')}
            >
              All 1 Mark
            </button>
            <button
              type="button"
              className={`genPill ${marks === '2' ? 'isOn' : ''}`}
              onClick={() => setMarks('2')}
            >
              All 2 Marks
            </button>
            <button
              type="button"
              className={`genPill ${marks === '3' ? 'isOn' : ''}`}
              onClick={() => setMarks('3')}
            >
              All 3 Marks
            </button>
          </div>

          <div className="genHint">Uniform distribution helps in standard evaluation.</div>
        </div>

        <div className="genSummary">
          <div className="genSummaryTop">
            <div className="genSummaryLabel">GENERATION SUMMARY</div>
            <div className="genSummaryMeta">
              <span className="genMetaItem">AI-Optimized</span>
              <span className="genMetaItem">~90s build time</span>
            </div>
          </div>
          <button className="genGo" type="button" onClick={() => navigate('/homework/review-questions')}>
            Generate Questions <span aria-hidden="true">⚡</span>
          </button>
        </div>
      </div>
    </div>
  )
}

