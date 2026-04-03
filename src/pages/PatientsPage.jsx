import { Link } from 'react-router-dom';
import { useState } from 'react';
import StatusBadge from '../components/StatusBadge';
import { ChevronRight, AlertTriangle, Clock, Search } from 'lucide-react';
import './PatientsPage.css';

const getSeverityStatus = (score) => {
  if (score >= 9) return 'critical';
  if (score >= 7) return 'warning';
  return 'healthy';
};

const formatWait = (minutes) => {
  if (minutes === 0) return 'Now';
  return `~${minutes}m`;
};

const formatArrival = (iso) => {
  const diff = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  return `Arrived ${diff}m ago`;
};

const PatientsPage = ({ patients }) => {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');

  const sorted = [...patients]
    .filter((p) => {
      if (filter === 'active') return !p.completed;
      if (filter === 'completed') return p.completed;
      if (filter === 'emergency') return p.triage.priority === 'EMERGENCY';
      return true;
    })
    .filter((p) => p.name.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (a.triage.priority === 'EMERGENCY' && b.triage.priority !== 'EMERGENCY') return -1;
      if (b.triage.priority === 'EMERGENCY' && a.triage.priority !== 'EMERGENCY') return 1;
      return b.triage.severity_score - a.triage.severity_score;
    });

  const emergencyCount = patients.filter((p) => p.triage.priority === 'EMERGENCY').length;

  return (
    <div className="patients-page">
      <div className="page-header">
        <div>
          <h1 className="headline">Triage Queue</h1>
          <p className="subtitle">Real-time status of incoming emergency and clinical admissions.</p>
        </div>
        <div className="queue-meta">
          <div className="queue-stat">
            <Clock size={16} />
            <span>Avg Wait</span>
            <strong>12.4m</strong>
          </div>
        </div>
      </div>

      {emergencyCount > 0 && (
        <div className="emergency-banner-patients">
          <AlertTriangle size={18} />
          <span>{emergencyCount} EMERGENCY patient{emergencyCount > 1 ? 's' : ''} require immediate attention</span>
        </div>
      )}

      <div className="queue-controls">
        <div className="filter-tabs">
          {['all', 'active', 'emergency', 'completed'].map((f) => (
            <button
              key={f}
              className={`filter-tab ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
              {f === 'emergency' && emergencyCount > 0 && (
                <span className="tab-badge">{emergencyCount}</span>
              )}
            </button>
          ))}
        </div>
        <div className="search-box">
          <Search size={16} color="var(--color-on-surface-variant)" />
          <input
            type="text"
            placeholder="Search patients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="queue-list">
        {sorted.map((p) => (
          <Link to={`/patients/${p.id}`} key={p.id} className="queue-item-link">
            <div className={`queue-item ${p.triage.priority === 'EMERGENCY' ? 'queue-item-emergency' : ''} ${p.completed ? 'queue-item-done' : ''}`}>
              {p.triage.priority === 'EMERGENCY' && (
                <div className="emergency-flag">
                  <AlertTriangle size={12} /> EMERGENCY
                </div>
              )}
              <div className="queue-item-left">
                <div className={`q-avatar ${p.triage.priority === 'EMERGENCY' ? 'q-avatar-em' : ''}`}>
                  {p.name.charAt(0)}
                </div>
                <div>
                  <div className="q-name">{p.name}</div>
                  <div className="q-meta">
                    {p.id} · {p.age}/{p.gender.charAt(0)} · {formatArrival(p.arrivalTime)}
                  </div>
                </div>
              </div>

              <div className="queue-item-center">
                <div className="q-dept">{p.triage.department}</div>
                <div className="q-symptoms">{p.triage.symptoms.slice(0, 2).join(', ')}</div>
              </div>

              <div className="queue-item-right">
                <div className="severity-block">
                  <div className={`severity-score score-${getSeverityStatus(p.triage.severity_score)}`}>
                    {p.triage.severity_score.toFixed(1)}
                  </div>
                  <div className="severity-label">/ 10</div>
                </div>
                <StatusBadge
                  status={p.completed ? 'healthy' : getSeverityStatus(p.triage.severity_score)}
                  label={p.completed ? 'Completed' : p.triage.urgency}
                />
                <div className="wait-badge">
                  <Clock size={12} />
                  {formatWait(p.waitTime)}
                </div>
                <ChevronRight size={18} color="var(--color-outline)" />
              </div>
            </div>
          </Link>
        ))}

        {sorted.length === 0 && (
          <div className="empty-state">No patients match this filter.</div>
        )}
      </div>
    </div>
  );
};

export default PatientsPage;
