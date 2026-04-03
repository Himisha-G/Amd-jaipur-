import { Link } from 'react-router-dom';
import { Activity, Clock, FileText, ChevronRight, AlertTriangle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import './Dashboard.css';

const getSeverityStatus = (score) => {
  if (score >= 9) return 'critical';
  if (score >= 7) return 'warning';
  return 'healthy';
};

const Dashboard = ({ patients }) => {
  const activePatients = patients.filter((p) => !p.completed);
  const emergencies = patients.filter((p) => p.triage.priority === 'EMERGENCY');
  const pending = patients.filter((p) => p.flagged);

  return (
    <div className="dashboard">
      <div className="page-header">
        <div>
          <h1 className="headline">Good morning, Dr. Jenkins</h1>
          <p className="subtitle">Here is your daily clinic overview.</p>
        </div>
        <Link to="/intake"><Button variant="primary">+ New Patient</Button></Link>
      </div>

      {emergencies.length > 0 && (
        <div className="emergency-banner">
          <AlertTriangle size={20} />
          <strong>{emergencies.length} EMERGENCY CASE{emergencies.length > 1 ? 'S' : ''}</strong>
          — Immediate attention required.
          <Link to="/patients" className="em-link">View Queue →</Link>
        </div>
      )}

      <div className="grid-3">
        <Card>
          <div className="stat-header">
            <Activity size={18} color="var(--color-primary)" />
            <span className="label-sm">Active Patients</span>
          </div>
          <div className="stat-value">{activePatients.length}</div>
          <div className="stat-footer"><span className="trend-positive">+4%</span> vs last week</div>
        </Card>
        <Card>
          <div className="stat-header">
            <Clock size={18} color="var(--color-tertiary)" />
            <span className="label-sm">Avg Wait Time</span>
          </div>
          <div className="stat-value">12<span style={{ fontSize: '1.25rem', fontWeight: 400 }}>m</span></div>
          <div className="stat-footer">Across all departments</div>
        </Card>
        <Card>
          <div className="stat-header">
            <FileText size={18} color="var(--color-secondary)" />
            <span className="label-sm">Flagged Follow-ups</span>
          </div>
          <div className="stat-value">{pending.length}</div>
          <div className="stat-footer">{emergencies.length} emergency active</div>
        </Card>
      </div>

      <div className="grid-2-1">
        <Card>
          <div className="section-header">
            <h3>Incoming Patients — Triage Queue</h3>
            <Link to="/patients"><Button variant="tertiary" style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>View All</Button></Link>
          </div>
          <div className="patients-list">
            {patients.slice(0, 4).map((p) => (
              <Link to={`/patients/${p.id}`} key={p.id} className="patient-row-link">
                <div className={`patient-row ${p.triage.priority === 'EMERGENCY' ? 'emergency-row' : ''}`}>
                  <div className="patient-row-left">
                    <div className={`patient-avatar-sm ${p.triage.priority === 'EMERGENCY' ? 'avatar-em' : ''}`}>
                      {p.name.charAt(0)}
                    </div>
                    <div>
                      <div className="patient-name">{p.name}</div>
                      <div className="patient-meta">{p.triage.department} · {p.triage.urgency}</div>
                    </div>
                  </div>
                  <div className="patient-row-right">
                    <StatusBadge
                      status={getSeverityStatus(p.triage.severity_score)}
                      label={p.completed ? 'Completed' : `${p.triage.severity_score.toFixed(1)}`}
                    />
                    <ChevronRight size={16} color="var(--color-outline)" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Card>

        <div className="stack">
          {emergencies[0] && (
            <Card floating style={{ borderTop: '4px solid var(--color-error)' }}>
              <div className="section-header">
                <h3 style={{ color: 'var(--color-error)', fontSize: '1rem' }}>⚠ Emergency Alert</h3>
                <StatusBadge status="critical" label="CRITICAL" />
              </div>
              <p><strong>{emergencies[0].name}</strong></p>
              <p style={{ fontSize: '0.875rem', color: 'var(--color-on-surface-variant)', margin: '0.5rem 0 1rem' }}>
                {emergencies[0].triage.symptoms.join(', ')}
              </p>
              <Link to={`/patients/${emergencies[0].id}`}>
                <Button variant="primary" style={{ width: '100%' }}>Review Patient File</Button>
              </Link>
            </Card>
          )}
          <Card>
            <div className="section-header"><h3>Upcoming Schedule</h3></div>
            {[
              { time: '12:30 PM', event: 'Team Sync', loc: 'Conference Room A' },
              { time: '02:00 PM', event: 'Surgery Prep', loc: 'O.R. 2' },
              { time: '04:00 PM', event: 'Patient Rounds', loc: 'Ward 3' },
            ].map((s, i) => (
              <div key={i} className="schedule-row">
                <span className="schedule-time">{s.time}</span>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{s.event}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--color-on-surface-variant)' }}>{s.loc}</div>
                </div>
              </div>
            ))}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
