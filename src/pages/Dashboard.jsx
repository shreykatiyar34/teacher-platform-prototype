import { Link } from 'react-router-dom'
import {
  IconAlert,
  IconBell,
  IconCheck,
  IconClock,
  IconPlay,
  IconPlus,
  IconUsers,
} from '../components/Icons.jsx'

export default function Dashboard() {
  const stats = [
    {
      value: 3,
      title: 'Reviews',
      subtitle: 'Pending',
      icon: <IconAlert />,
      iconBg: 'rgba(245, 158, 11, 0.14)',
      iconColor: '#D97706',
    },
    {
      value: 0,
      title: 'New',
      subtitle: 'Submissions',
      icon: <IconPlay />,
      iconBg: 'rgba(59, 130, 246, 0.14)',
      iconColor: '#2563EB',
    },
    {
      value: 12,
      title: 'Completed',
      subtitle: 'Today',
      icon: <IconCheck />,
      iconBg: 'rgba(34, 197, 94, 0.14)',
      iconColor: '#16A34A',
    },
    {
      value: 2,
      title: 'Upcoming',
      subtitle: 'Live Classes',
      icon: <IconClock />,
      iconBg: 'rgba(168, 85, 247, 0.14)',
      iconColor: '#7C3AED',
    },
  ]

  const batches = [
    { title: 'Batch 7PM–8PM', students: 15, active: true },
    { title: 'Batch 6PM–7PM', students: 20 },
    { title: 'Batch 4PM–5PM', students: 18 },
  ]

  const studentsNeedingAttention = [
    { initials: 'PV', name: 'Piyush V.', flag: 'Repeated Mistakes', tone: 'danger' },
    { initials: 'AS', name: 'Aruna S.', flag: 'Low Submissions', tone: 'warn' },
    { initials: 'RK', name: 'Rahul K.', flag: 'Low Submissions', tone: 'warn' },
  ]

  return (
    <div className="pagePad">
      <header className="topbar">
        <div className="welcome">
          <div className="avatar" aria-hidden="true" />
          <div className="welcomeText">
            <div className="welcomeKicker">Welcome back,</div>
            <div className="welcomeName">Mrs. Sharma</div>
          </div>
        </div>

        <button className="notifBtn" type="button" aria-label="Notifications">
          <IconBell />
          <span className="notifDot" aria-hidden="true" />
        </button>
      </header>

      <section className="section">
        <h2 className="sectionTitle">Today at a Glance</h2>
        <div className="statGrid">
          {stats.map((s) => (
            <div key={`${s.title}-${s.subtitle}`} className="statCard">
              <div
                className="statIcon"
                style={{ background: s.iconBg, color: s.iconColor }}
                aria-hidden="true"
              >
                {s.icon}
              </div>
              <div className="statValue">{s.value}</div>
              <div className="statMeta">
                <div className="statTitle">{s.title}</div>
                <div className="statSubtitle">{s.subtitle}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="lowerGrid">
        <div className="panel">
          <div className="panelHeader">
            <h3 className="panelTitle">Active Batches</h3>
            <Link className="modifyLink" to="/manage-batches">
              Modify
            </Link>
          </div>

          <div className="batchGrid">
            {batches.map((b) => (
              <div key={b.title} className={`batchCard ${b.active ? 'isActive' : ''}`}>
                <div className="batchTop">
                  <div className="batchIcon" aria-hidden="true">
                    <IconUsers />
                  </div>
                  {b.active ? <span className="pill">Active</span> : null}
                </div>
                <div className="batchTitle">{b.title}</div>
                <div className="batchSub">{b.students} Students</div>
              </div>
            ))}

            <button className="batchCard isAdd" type="button">
              <div className="addCircle" aria-hidden="true">
                <IconPlus />
              </div>
              <div className="addText">Add New Batch</div>
            </button>
          </div>
        </div>

        <div className="panel">
          <div className="panelHeader panelHeaderSplit">
            <h3 className="panelTitle">Students Needing Attention</h3>
          </div>

          <div className="attentionList">
            {studentsNeedingAttention.map((s) => (
              <div key={s.name} className="attentionRow">
                <div className={`initials ${s.tone === 'danger' ? 'isDanger' : 'isWarn'}`}>
                  {s.initials}
                </div>
                <div className="attentionText">
                  <div className="attentionName">{s.name}</div>
                  <div className={`attentionFlag ${s.tone === 'danger' ? 'isDanger' : 'isWarn'}`}>
                    <span className="flagDot" aria-hidden="true" />
                    {s.flag.toUpperCase()}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <a className="viewAll" href="#" onClick={(e) => e.preventDefault()}>
            View All Flags
          </a>
        </div>
      </section>
    </div>
  )
}

