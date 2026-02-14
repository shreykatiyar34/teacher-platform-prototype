import { Link } from 'react-router-dom'
import { IconCheckBadge } from '../components/Icons.jsx'

export default function HomeworkSuccess() {
  return (
    <div className="succPage">
      <div className="succWrap">
        <div className="succIcon" aria-hidden="true">
          <IconCheckBadge />
        </div>
        <div className="succTitle">Success!</div>
        <div className="succSub">Homework assigned successfully to Batch A (4–5 PM)</div>

        <div className="succCard">
          <div className="succCardTop">
            <div className="succCardLabel">ASSIGNED QUESTIONS</div>
            <div className="succPill">2 ITEMS</div>
          </div>

          <div className="succList">
            <div className="succRow">
              <div className="succNum">1</div>
              <div className="succText">Find the roots of the equation (2x² − 7x + 3 = 0).</div>
            </div>
            <div className="succRow">
              <div className="succNum">2</div>
              <div className="succText">Differentiate the function with respect to x.</div>
            </div>
          </div>
        </div>

        <div className="succActions">
          <Link className="succPrimary" to="/homework">
            Assign New Homework
          </Link>
          <Link className="succSecondary" to="/">
            Go to Dashboard
          </Link>
        </div>
      </div>
    </div>
  )
}

