import { useEffect, useMemo, useState } from 'react'
import { IconCheck, IconSearch, IconSliders, IconX } from '../components/Icons.jsx'

function Progress({ value, tone }) {
  return (
    <div className="anProg">
      <div className={`anProgFill tone-${tone}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

function Status({ label, tone }) {
  return <div className={`anStatus tone-${tone}`}>{label}</div>
}

function SegBar({ onTime, late, missing }) {
  const sum = Math.max(1, onTime + late + missing)
  const w1 = (onTime / sum) * 100
  const w2 = (late / sum) * 100
  const w3 = (missing / sum) * 100

  return (
    <div className="anSegBar" aria-label={`On-time ${onTime}%, late ${late}%, missing ${missing}%`}>
      <div className="anSeg anSegOn" style={{ width: `${w1}%` }} />
      <div className="anSeg anSegLate" style={{ width: `${w2}%` }} />
      <div className="anSeg anSegMiss" style={{ width: `${w3}%` }} />
    </div>
  )
}

function MasteryBar({ value, tone }) {
  return (
    <div className="anMastBar">
      <div className={`anMastFill tone-${tone}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

function Chip({ tone, icon = 'check', children }) {
  return (
    <span className={`anChip tone-${tone}`}>
      <span className="anChipTick" aria-hidden="true">
        {icon === 'check' ? <IconCheck /> : null}
        {icon === 'spark' ? <span className="anChipSpark">↗</span> : null}
        {icon === 'empty' ? <span className="anChipEmpty">○</span> : null}
      </span>
      {children}
    </span>
  )
}

export default function Analytics() {
  const tabs = useMemo(
    () => [
      { id: 'coverage', label: 'Coverage' },
      { id: 'submissions', label: 'Submissions' },
      { id: 'performance', label: 'Performance' },
    ],
    [],
  )
  const scopes = useMemo(
    () => [
      { id: 'overall', label: 'Overall' },
      { id: 'batchA', label: 'Batch-A (7–8PM)' },
      { id: 'batchB', label: 'Batch-B (8–9PM)' },
      { id: 'studentwise', label: 'Student-wise' },
    ],
    [],
  )

  const [activeTab, setActiveTab] = useState('coverage')
  const [activeScope, setActiveScope] = useState('overall')
  const [isStudentModalOpen, setIsStudentModalOpen] = useState(false)
  const [studentQuery, setStudentQuery] = useState('')
  const [activeStudentId, setActiveStudentId] = useState('ravi')
  const [pendingStudentId, setPendingStudentId] = useState('ravi')

  useEffect(() => {
    if (!isStudentModalOpen) return
    setPendingStudentId(activeStudentId)
  }, [isStudentModalOpen, activeStudentId])

  useEffect(() => {
    document.body.style.overflow = isStudentModalOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isStudentModalOpen])

  const students = useMemo(
    () => [
      { id: 'ravi', name: 'Ravi G.', subtitle: 'Improving Consistent', status: 'good' },
      { id: 'ananya', name: 'Ananya S.', subtitle: 'Consistent Progress', status: 'good' },
      { id: 'vikram', name: 'Vikram R.', subtitle: 'Needs Attention', status: 'warn' },
      { id: 'priya', name: 'Priya K.', subtitle: 'Rapid Improver', status: 'good' },
    ],
    [],
  )

  const activeStudent = students.find((s) => s.id === activeStudentId) ?? students[0]
  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(studentQuery.trim().toLowerCase()),
  )

  const submissionChapters = [
    { chapter: 'CHAPTER 01', title: 'Quadratic Equations', onTime: 82, late: 15, missing: 10 },
    { chapter: 'CHAPTER 02', title: 'Polynomials', onTime: 65, late: 20, missing: 15 },
    { chapter: 'CHAPTER 03', title: 'Triangles', onTime: 40, late: 30, missing: 30 },
  ]

  const mastery = [
    {
      title: 'Quadratic Equations',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 72,
      tone: 'blue',
      chips: [],
    },
    {
      title: 'Polynomials',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 85,
      tone: 'green',
      chips: ['Factoring', 'Roots'],
    },
    {
      title: 'Triangles',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 44,
      tone: 'orange',
      chips: ['Similarities'],
    },
    {
      title: 'Real Numbers',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 90,
      tone: 'green',
      chips: [],
    },
    {
      title: 'Circles',
      meta: 'MATHEMATICS • GEOMETRY',
      avg: 0,
      tone: 'muted',
      chips: [],
    },
  ]

  const studentMastery = [
    {
      title: 'Quadratic Equations',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 78,
      tone: 'blue',
      chips: [
        { label: 'Factoring', tone: 'green', icon: 'check' },
        { label: 'Roots', tone: 'green', icon: 'check' },
        { label: 'Quadratic Formula', tone: 'orange', icon: 'spark' },
      ],
    },
    {
      title: 'Polynomials',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 62,
      tone: 'blue',
      chips: [
        { label: 'Zeroes', tone: 'green', icon: 'check' },
        { label: 'Division Algorithm', tone: 'orange', icon: 'spark' },
      ],
    },
    {
      title: 'Triangles',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 45,
      tone: 'orange',
      chips: [
        { label: 'Similarity', tone: 'ghost', icon: 'empty' },
        { label: 'Pythagoras', tone: 'ghost', icon: 'empty' },
      ],
    },
    {
      title: 'Real Numbers',
      meta: 'MATHEMATICS • ALGEBRA',
      avg: 90,
      tone: 'green',
      chips: [
        { label: "Euclid's Division", tone: 'green', icon: 'check' },
        { label: 'Irrationality', tone: 'green', icon: 'check' },
      ],
    },
  ]

  const curriculum = [
    {
      title: 'Quadratic Equations',
      meta: 'ALGEBRA • CLASS 10',
      hw: '5 HWs',
      progress: 78,
      target: 'TARGET: 4 HWs',
      status: { label: 'ON TRACK', tone: 'blue' },
    },
    {
      title: 'Polynomials',
      meta: 'ALGEBRA • CLASS 10',
      hw: '8 HWs',
      progress: 100,
      target: 'TARGET: 4 HWs',
      status: { label: 'FULLY COVERED', tone: 'green' },
    },
    {
      title: 'Triangles',
      meta: 'GEOMETRY • CLASS 10',
      hw: '3 HWs',
      progress: 46,
      target: 'TARGET: 6 HWs',
      status: { label: 'MORE PRACTICE NEEDED', tone: 'orange' },
    },
    {
      title: 'Real Numbers',
      meta: 'NUMBER SYSTEMS • CLASS 9',
      hw: '6 HWs',
      progress: 84,
      target: 'TARGET: 5 HWs',
      status: { label: 'COMPLETED', tone: 'blue2' },
    },
  ]

  return (
    <div className="anPage">
      <header className="anTop">
        <div className="anTopLeft">
          <div className="anTitle">Analytics</div>
          <div className="anClassPill">CLASS 10-A • MATHEMATICS</div>
        </div>
      </header>

      <div className="anTabs">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`anTab ${activeTab === t.id ? 'isOn' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'submissions' ? (
        <>
          <div className="anSubNav">
            <div className="anUnderTabs">
              {scopes.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className={`anUnderTab ${activeScope === s.id ? 'isOn' : ''}`}
                  onClick={() => setActiveScope(s.id)}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div className="anLegend" aria-label="Legend">
              <span className="anLegItem">
                <span className="anLegDot isOn" aria-hidden="true" /> ON-TIME
              </span>
              <span className="anLegItem">
                <span className="anLegDot isLate" aria-hidden="true" /> LATE
              </span>
              <span className="anLegItem">
                <span className="anLegDot isMiss" aria-hidden="true" /> MISSING
              </span>
            </div>
          </div>

          <div className="anSubCards">
            {submissionChapters.map((c) => (
              <div key={c.chapter} className="anSubCard">
                <div className="anSubTop">
                  <div>
                    <div className="anChap">{c.chapter}</div>
                    <div className="anChapTitle">{c.title}</div>
                  </div>
                  <div className="anRatePill">
                    <span>{c.onTime}%</span>
                    <span className="anRateCheck" aria-hidden="true">
                      <IconCheck />
                    </span>
                  </div>
                </div>

                <SegBar onTime={c.onTime} late={c.late} missing={c.missing} />

                <div className="anSubBottom">
                  <div className="anSubPct isOn">{c.onTime}% ON-TIME</div>
                  <div className="anSubPct isLate">{c.late}% LATE</div>
                  <div className="anSubPct isMiss">{c.missing}% MISSING</div>
                </div>
              </div>
            ))}
          </div>
        </>
      ) : activeTab === 'performance' ? (
        <>
          <div className="anScopes">
            {scopes.map((s) => (
              <button
                key={s.id}
                type="button"
                className={`anScope ${activeScope === s.id ? 'isOn' : ''}`}
                onClick={() => setActiveScope(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          {activeScope === 'studentwise' ? (
            <>
              <div className="anStudentCard">
                <div className="anStudentLeft">
                  <div className="anStudentAvatar" aria-hidden="true" />
                  <div>
                    <div className="anActiveKicker">ACTIVE STUDENT</div>
                    <div className="anStudentName">{activeStudent.name}</div>
                  </div>
                </div>
                <button
                  className="anSwitchBtn"
                  type="button"
                  onClick={() => {
                    setStudentQuery('')
                    setIsStudentModalOpen(true)
                  }}
                >
                  Switch Student
                </button>
              </div>

              <div className="anPerfHeader">
                <div className="anPerfTitle">CHAPTER-WISE MASTERY</div>
                <div className="anPerfAvg">AVG SCORE</div>
              </div>

              <div className="anPerfGrid">
                {studentMastery.map((m) => (
                  <div key={m.title} className="anPerfCard">
                    <div className="anPerfTop">
                      <div>
                        <div className="anPerfName">{m.title}</div>
                        <div className="anPerfMeta">{m.meta}</div>
                      </div>
                      <div className={`anPerfPct tone-${m.tone}`}>{m.avg}%</div>
                    </div>

                    <MasteryBar value={m.avg} tone={m.tone} />

                    {m.chips?.length ? (
                      <div className="anChipRow">
                        {m.chips.map((c) => (
                          <Chip key={c.label} tone={c.tone} icon={c.icon}>
                            {c.label}
                          </Chip>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>

              {isStudentModalOpen ? (
                <div
                  className="anModalOverlay"
                  role="presentation"
                  onClick={() => setIsStudentModalOpen(false)}
                >
                  <div
                    className="anModal"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Select Student"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="anModalTop">
                      <div className="anModalTitle">Select Student</div>
                      <button
                        className="anModalClose"
                        type="button"
                        aria-label="Close"
                        onClick={() => setIsStudentModalOpen(false)}
                      >
                        <IconX />
                      </button>
                    </div>

                    <div className="anModalSearch">
                      <span className="anSearchIcon" aria-hidden="true">
                        <IconSearch />
                      </span>
                      <input
                        className="anSearchInput"
                        value={studentQuery}
                        onChange={(e) => setStudentQuery(e.target.value)}
                        placeholder="Search student name"
                        aria-label="Search student name"
                      />
                    </div>

                    <div className="anStudentList">
                      {filteredStudents.map((s) => {
                        const isOn = pendingStudentId === s.id
                        return (
                          <button
                            key={s.id}
                            type="button"
                            className={`anStudentRow ${isOn ? 'isOn' : ''}`}
                            onClick={() => setPendingStudentId(s.id)}
                          >
                            <div className="anRowLeft">
                              <div className="anRowAvatar" aria-hidden="true" />
                              <span className={`anRowDot ${s.status === 'warn' ? 'isWarn' : 'isGood'}`} />
                              <div className="anRowText">
                                <div className={`anRowName ${isOn ? 'isOn' : ''}`}>{s.name}</div>
                                <div className="anRowSub">{s.subtitle}</div>
                              </div>
                            </div>
                            <div className={`anRowCheck ${isOn ? 'isOn' : ''}`} aria-hidden="true">
                              {isOn ? '✓' : ''}
                            </div>
                          </button>
                        )
                      })}
                    </div>

                    <div className="anModalBottom">
                      <button className="anModalCancel" type="button" onClick={() => setIsStudentModalOpen(false)}>
                        Cancel
                      </button>
                      <button
                        className="anModalConfirm"
                        type="button"
                        onClick={() => {
                          setActiveStudentId(pendingStudentId)
                          setIsStudentModalOpen(false)
                        }}
                      >
                        Confirm
                      </button>
                    </div>
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            <>
              <div className="anPerfHeader">
                <div className="anPerfTitle">CHAPTER-WISE MASTERY</div>
                <div className="anPerfAvg">AVG SCORE</div>
              </div>

              <div className="anPerfList">
                {mastery.map((m) => (
                  <div key={m.title} className="anPerfCard">
                    <div className="anPerfTop">
                      <div>
                        <div className="anPerfName">{m.title}</div>
                        <div className="anPerfMeta">{m.meta}</div>
                      </div>
                      <div className={`anPerfPct tone-${m.tone}`}>{m.avg}%</div>
                    </div>

                    <MasteryBar value={m.avg} tone={m.tone} />

                    {m.chips.length ? (
                      <div className="anChipRow">
                        {m.chips.map((c) => (
                          <Chip key={c} tone={m.tone === 'orange' ? 'orange' : 'green'}>
                            {c}
                          </Chip>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <>
          <div className="anScopes">
            {scopes.slice(0, 3).map((s) => (
              <button
                key={s.id}
                type="button"
                className={`anScope ${activeScope === s.id ? 'isOn' : ''}`}
                onClick={() => setActiveScope(s.id)}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="anStats">
            <div className="anStat">
              <div className="anStatKicker">CHAPTERS TAUGHT</div>
              <div className="anStatValue">
                <span className="anBig">12</span>
                <span className="anSmall">/15</span>
              </div>
            </div>
            <div className="anStat">
              <div className="anStatKicker">TOTAL HOMEWORKS</div>
              <div className="anStatValue">
                <span className="anBig">48</span>
                <span className="anPct">+8%</span>
              </div>
            </div>
          </div>

          <div className="anSectionRow">
            <div className="anSectionTitle">CURRICULUM PROGRESS</div>
            <button className="anModify" type="button">
              <span className="anModifyIcon" aria-hidden="true">
                <IconSliders />
              </span>
              Modify Plan
            </button>
          </div>

          <div className="anCurr">
            {curriculum.map((c) => (
              <div key={c.title} className="anCard">
                <div className="anCardTop">
                  <div>
                    <div className="anCardTitle">{c.title}</div>
                    <div className="anCardMeta">{c.meta}</div>
                  </div>
                  <div className="anHwPill">{c.hw}</div>
                </div>

                <Progress value={c.progress} tone="blue" />

                <div className="anCardBottom">
                  <div className="anTarget">{c.target}</div>
                  <Status label={c.status.label} tone={c.status.tone} />
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

