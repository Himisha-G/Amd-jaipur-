import './TopBar.css';
import { Search, Bell } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const pageTitles = {
  '/': 'Dashboard',
  '/patients': 'Triage Queue',
  '/analytics': 'Analytics',
  '/intake': 'New Patient Intake',
};

const TopBar = () => {
  const { pathname } = useLocation();
  const base = '/' + pathname.split('/')[1];
  const title = pathname.startsWith('/patients/') ? 'Patient File' : pageTitles[base] || '';

  return (
    <header className="topbar">
      <div className="topbar-search">
        <Search size={18} color="var(--color-on-surface-variant)" />
        <input type="text" placeholder="Search patients, records..." />
      </div>
      <div className="topbar-actions">
        <Link to="/intake" className="intake-quick-btn">+ New Patient</Link>
        <button className="icon-btn">
          <Bell size={20} />
          <span className="badge" />
        </button>
      </div>
    </header>
  );
};

export default TopBar;
