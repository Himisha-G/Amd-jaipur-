import { NavLink } from 'react-router-dom';
import { Home, Users, Calendar, BarChart2, Activity, Plus } from 'lucide-react';
import './Sidebar.css';

const navItems = [
  { to: '/', icon: Home, label: 'Dashboard', exact: true },
  { to: '/patients', icon: Users, label: 'Patients' },
  { to: '/analytics', icon: BarChart2, label: 'Analytics' },
  { to: '/intake', icon: Calendar, label: 'New Intake' },
];

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <Activity className="brand-icon" size={26} />
        <h2 className="headline" style={{ fontSize: '1.15rem', margin: 0 }}>SmartClinic</h2>
      </div>

      <nav className="sidebar-nav">
        <ul>
          {navItems.map(({ to, icon: Icon, label, exact }) => (
            <li key={to}>
              <NavLink
                to={to}
                end={exact}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                <Icon size={20} />
                <span className="label-sm" style={{ textTransform: 'none' }}>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className="sidebar-new-patient">
        <NavLink to="/intake" className="new-intake-btn">
          <Plus size={18} />
          <span>New Patient</span>
        </NavLink>
      </div>

      <div className="sidebar-footer">
        <div className="user-profile">
          <div className="avatar">DR</div>
          <div>
            <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>Dr. Sarah Jenkins</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>Chief of Surgery</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
