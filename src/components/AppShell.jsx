import { NavLink } from 'react-router-dom'
import { IconCap, IconChartBar, IconChartLine, IconDoc, IconGrid, IconMoon } from './Icons.jsx'

export default function AppShell({ children }) {
  const navItems = [
    { label: 'Dashboard', to: '/', icon: <IconGrid /> },
    { label: 'Homework', to: '/homework', icon: <IconDoc /> },
    { label: 'Results', to: '/results', icon: <IconChartBar /> },
    { label: 'Analytics', to: '/analytics', icon: <IconChartLine /> },
  ]

  return (
    <div className="appShell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brandMark" aria-hidden="true">
            <IconCap />
          </span>
          <span className="brandName">EduDash</span>
        </div>

        <nav className="nav">
          {navItems.map((item) =>
            item.disabled ? (
              <a
                key={item.label}
                className="navItem"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                <span className="navIcon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="navLabel">{item.label}</span>
              </a>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                className={({ isActive }) => `navItem ${isActive ? 'isActive' : ''}`}
              >
                <span className="navIcon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="navLabel">{item.label}</span>
              </NavLink>
            ),
          )}
        </nav>

        <div className="sidebarFooter">
          <button className="ghostIconBtn" type="button" aria-label="Toggle theme">
            <IconMoon />
          </button>
        </div>
      </aside>

      <main className="main">{children}</main>
    </div>
  )
}
