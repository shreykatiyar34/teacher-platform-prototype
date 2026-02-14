import { Link } from 'react-router-dom'
import {
  IconArrowLeft,
  IconBell,
  IconChevronRight,
  IconPlus,
  IconTransfer,
  IconTrash,
  IconUserMinus,
  IconUserPlus,
} from '../components/Icons.jsx'

export default function ManageBatches() {
  const activeBatches = [
    { title: 'Batch 7PM–8PM', meta: '15 Students enrolled' },
    { title: 'Batch 8PM–9PM', meta: '20 Students enrolled' },
    { title: 'Batch 10AM–11AM', meta: '12 Students enrolled' },
    { title: 'Batch 4PM–5PM', meta: '18 Students enrolled' },
  ]

  const actions = [
    { label: 'Create a new batch', icon: <IconPlus />, tone: 'green' },
    { label: 'Remove an existing batch', icon: <IconTrash />, tone: 'red' },
    { label: 'Add students to a batch', icon: <IconUserPlus />, tone: 'purple' },
    { label: 'Remove students from a batch', icon: <IconUserMinus />, tone: 'orange' },
    { label: 'Transfer students between batches', icon: <IconTransfer />, tone: 'blue' },
  ]

  return (
    <div className="managePage">
      <header className="manageTopbar">
        <div className="manageLeft">
          <Link className="iconBtn" to="/" aria-label="Back to dashboard">
            <IconArrowLeft />
          </Link>
          <div className="manageTitle">Manage Batches</div>
        </div>

        <div className="manageRight">
          <button className="iconBtn isNotif" type="button" aria-label="Notifications">
            <IconBell />
            <span className="notifDot" aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="manageBody">
        <div className="manageGrid">
          <section className="manageSection">
            <div className="manageSectionHeader">
              <div className="manageSectionTitle">Active Batches</div>
              <div className="manageSectionMeta">Total 4 batches</div>
            </div>

            <div className="manageBatchGrid">
              {activeBatches.map((b) => (
                <button key={b.title} className="manageBatchCard" type="button">
                  <div className="manageBatchText">
                    <div className="manageBatchTitle">{b.title}</div>
                    <div className="manageBatchMeta">{b.meta}</div>
                  </div>
                  <div className="manageBatchChevron" aria-hidden="true">
                    <IconChevronRight />
                  </div>
                </button>
              ))}
            </div>
          </section>

          <aside className="quickActions">
            <div className="quickTitle">Quick Actions</div>
            <div className="quickList">
              {actions.map((a) => (
                <button key={a.label} className="quickRow" type="button">
                  <span className={`quickIcon tone-${a.tone}`} aria-hidden="true">
                    {a.icon}
                  </span>
                  <span className="quickLabel">{a.label}</span>
                </button>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}

