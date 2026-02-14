import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  IconCamera,
  IconChevronDown,
  IconInfo,
  IconNotebook,
  IconPencil,
  IconSigma,
} from '../components/Icons.jsx'

export default function Homework() {
  const navigate = useNavigate()
  const methods = useMemo(
    () => [
      {
        id: 'photos',
        title: 'Upload Photos',
        subtitle: 'Scan physical worksheets or books from your camera or gallery.',
        icon: <IconCamera />,
        iconTone: 'green',
      },
      {
        id: 'bank',
        title: 'Question Bank',
        subtitle: 'Browse thousands of curated digital questions by topic and difficulty.',
        icon: <IconNotebook />,
        iconTone: 'slate',
      },
      {
        id: 'manual',
        title: 'Type Manually',
        subtitle: 'Create custom questions and multiple-choice answers from scratch.',
        icon: <IconPencil />,
        iconTone: 'slate',
      },
    ],
    [],
  )

  const [selectedMethod, setSelectedMethod] = useState(methods[0].id)

  return (
    <div className="homeworkPage">
      <div className="homeworkHeader">
        <div className="homeworkTitle">Assign Homework</div>
      </div>

      <div className="homeworkStepper">
        <div className="step isActive">
          <div className="stepDot">1</div>
          <div className="stepLabel">DETAILS</div>
        </div>
        <div className="step">
          <div className="stepDot">2</div>
          <div className="stepLabel">UPLOAD</div>
        </div>
        <div className="step">
          <div className="stepDot">3</div>
          <div className="stepLabel">REVIEW</div>
        </div>
        <div className="step">
          <div className="stepDot">4</div>
          <div className="stepLabel">ASSIGN</div>
        </div>
      </div>

      <div className="homeworkBody">
        <div className="homeworkCard">
          <div className="hwSectionTitle">SELECT CHAPTER</div>
          <button className="chapterSelect" type="button">
            <div className="chapterIcon" aria-hidden="true">
              <IconSigma />
            </div>
            <div className="chapterText">
              <div className="chapterTitle">Quadratic Equations</div>
              <div className="chapterMeta">Chapter 4 • Mathematics</div>
            </div>
            <div className="chapterChevron" aria-hidden="true">
              <IconChevronDown />
            </div>
          </button>

          <div className="hwSectionTitle hwMt">ASSIGNMENT METHOD</div>

          <div className="methodList">
            {methods.map((m) => {
              const checked = selectedMethod === m.id
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`methodRow ${checked ? 'isSelected' : ''}`}
                  onClick={() => setSelectedMethod(m.id)}
                >
                  <div className={`methodIcon hwTone-${m.iconTone}`} aria-hidden="true">
                    {m.icon}
                  </div>
                  <div className="methodText">
                    <div className="methodTitle">{m.title}</div>
                    <div className="methodSubtitle">{m.subtitle}</div>
                  </div>
                  <div className={`radio ${checked ? 'isChecked' : ''}`} aria-hidden="true" />
                </button>
              )
            })}
          </div>

          <div className="hwFooter">
            <div className="hwHint">
              <span className="hwHintIcon" aria-hidden="true">
                <IconInfo />
              </span>
              <span>You can change these settings later in the review step.</span>
            </div>

            <button
              className="hwContinue"
              type="button"
              onClick={() => {
                if (selectedMethod === 'photos') navigate('/homework/upload')
                if (selectedMethod === 'bank') navigate('/homework/generate')
              }}
            >
              Continue <span className="hwContinueArrow" aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

