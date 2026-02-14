import { Link } from 'react-router-dom'
import studentAnswerImg from '../assets/student-answer.png'
import { IconArrowLeft } from '../components/Icons.jsx'

function Pill({ tone, children }) {
  return <span className={`sePill tone-${tone}`}>{children}</span>
}

export default function ResultsStudentEvaluation() {
  return (
    <div className="sePage">
      <header className="seTop">
        <div className="seTopLeft">
          <Link className="seBack" to="/results/review" aria-label="Back">
            <IconArrowLeft />
          </Link>
          <div>
            <div className="seKicker">
              ASSIGNED: 14TH JUNE, 2026 <span className="seDot">•</span>{' '}
              <span className="seBatchPill">BATCH 7–8 PM</span>
            </div>
            <div className="seTopic">Quadratic Equations</div>
          </div>
        </div>

        <div className="seNavBtns">
          <button className="seNavBtn" type="button">
            Previous Student
          </button>
          <button className="seNavBtn isPrimary" type="button">
            Next Student
          </button>
        </div>
      </header>

      <div className="seBody">
        <div className="seStudentCard">
          <div className="seStudentLeft">
            <div className="seInitials">RG</div>
            <div>
              <div className="seName">Ravi G.</div>
              <div className="seTags">
                <Pill tone="red">WEAK: SUBSTITUTION</Pill>
                <Pill tone="green">STRONG: FACTORISATION</Pill>
              </div>
            </div>
          </div>

          <div className="seScoreBox">
            <div className="seScoreLabel">TOTAL SCORE</div>
            <div className="seScoreVal">
              14<span className="seScoreDen">/20</span>
            </div>
          </div>
        </div>

        <div className="seQCard">
          <div className="seQTop">
            <div className="seQBadge">Q1</div>
            <div className="seQMeta">
              <div className="seQTitle">Word Problem</div>
              <div className="seQSub">Application of quadratic formula in real-life scenarios.</div>
            </div>
            <div className="seMarks">4 MARKS</div>
          </div>

          <div className="seQText">
            Raj and Ajay are very close friends. Both families decide to go to Ranikhet by their own cars. Raj&apos;s
            car travels at a speed of x km/h while Ajay&apos;s car travels 5 km/h faster than Raj&apos;s car...
          </div>

          <div className="seSplit">
            <div className="seCol">
              <div className="seColTitle">STUDENT ANSWER</div>
              <div className="seImgFrame">
                <img className="seImg" src={studentAnswerImg} alt="Student answer" />
              </div>
            </div>

            <div className="seCol">
              <div className="seColTitle">AI ASSISTED EVALUATION</div>
              <div className="seEvalBox">
                <div className="seEvalTop">
                  <div className="seEvalScore">SCORE: 3/4</div>
                  <div className="seAccPill">85% ACCURACY</div>
                </div>
                <div className="seEvalText">
                  &quot;Incorrect substitution in the final sub-question led to distance error. 1 mark deducted. Formula
                  application was correct.&quot;
                </div>
                <button className="seFeedback" type="button">
                  Submit Feedback <span aria-hidden="true">›</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="seQCard seQCardCompact">
          <div className="seQTop">
            <div className="seQBadge">Q2</div>
            <div className="seQMeta">
              <div className="seQTitle">Upstream/Downstream</div>
              <div className="seQSub">Calculation of speed and time in relative motion.</div>
            </div>
            <div className="seMarks">4 MARKS</div>
          </div>

          <div className="seQText">
            The speed of a motor boat is 20 km/h. For covering 15 km the boat took 1 hour more for upstream than for
            downstream. Let the speed of the stream be x...
          </div>
        </div>
      </div>

      <footer className="seBottom">
        <label className="seAck">
          <input className="seChk" type="checkbox" />
          <span>I have reviewed all the submissions and provided individual feedback wherever necessary.</span>
        </label>
        <button className="seComplete" type="button">
          Complete Evaluation
        </button>
      </footer>
    </div>
  )
}

