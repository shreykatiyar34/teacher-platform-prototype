import { Link, useNavigate } from 'react-router-dom'
import { IconArrowLeft, IconCheck, IconDoc, IconMoon, IconRefresh } from '../components/Icons.jsx'

export default function HomeworkReviewQuestions() {
  const navigate = useNavigate()

  const questions = [
    {
      difficulty: 'HARD',
      marks: '3 MARKS',
      title: 'Find the roots of the equation',
      body: '2x² - 7x + 3 = 0',
      isMath: true,
    },
    {
      difficulty: 'HARD',
      marks: '5 MARKS',
      title: 'Solve for x by completing the square method:',
      body: 'x² - 10x + 21 = 0',
      isMath: true,
    },
    {
      difficulty: 'HARD',
      marks: '5 MARKS',
      title:
        'A train travels 360 km at a uniform speed. If the speed had been 5 km/h more, it would have taken 1 hour less for the same journey. Find the speed of the train.',
      body: null,
      isMath: false,
    },
    {
      difficulty: 'HARD',
      marks: '3 MARKS',
      title: 'Find the roots of the equation',
      body: 'x² - 9 = 0',
      isMath: true,
    },
  ]

  return (
    <div className="rqPage">
      <header className="rqTop">
        <div className="rqTopLeft">
          <Link className="rqBack" to="/homework/generate" aria-label="Back">
            <IconArrowLeft />
          </Link>
          <div className="rqTitle">Review Questions</div>
        </div>

        <div className="rqTopRight">
          <div className="rqDraft">Draft auto-saved 2m ago</div>
          <button className="rqMoon" type="button" aria-label="Theme">
            <IconMoon />
          </button>
        </div>
      </header>

      <div className="rqBody">
        <div className="rqTopicRow">
          <div>
            <div className="rqTopicKicker">TOPIC</div>
            <div className="rqTopic">Quadratic Equations</div>
          </div>

          <div className="rqCountPill">
            <span className="rqCountIcon" aria-hidden="true">
              <IconDoc />
            </span>
            <span>10 Questions</span>
          </div>
        </div>

        <div className="rqList">
          {questions.map((q, idx) => (
            <div key={idx} className="rqCard">
              <div className="rqCardTop">
                <div className="rqTags">
                  <span className="rqTag rqTagHard">{q.difficulty}</span>
                  <span className="rqTag rqTagMarks">{q.marks}</span>
                </div>

                <button className="rqChange" type="button">
                  <span className="rqChangeIcon" aria-hidden="true">
                    <IconRefresh />
                  </span>
                  Change
                </button>
              </div>

              <div className="rqQTitle">{q.title}</div>
              {q.body ? (
                <div className={`rqEquation ${q.isMath ? 'isMath' : ''}`}>{q.body}</div>
              ) : null}
            </div>
          ))}
        </div>
      </div>

      <footer className="rqBottom">
        <button className="rqFinalize" type="button" onClick={() => navigate('/homework/select-questions')}>
          Finalize Homework{' '}
          <span className="rqFinalizeIcon" aria-hidden="true">
            <IconCheck />
          </span>
        </button>
      </footer>
    </div>
  )
}

