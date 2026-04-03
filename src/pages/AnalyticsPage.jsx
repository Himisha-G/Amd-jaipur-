import { mockAnalytics } from '../data/mockAnalytics';
import Card from '../components/Card';
import StatusBadge from '../components/StatusBadge';
import { Users, TrendingUp, AlertTriangle, BarChart2 } from 'lucide-react';
import './AnalyticsPage.css';

const AnalyticsPage = ({ patients }) => {
  const { totalPatients, totalTrend, avgSeverity, emergencyCases, departmentDistribution, peakHours, recentFeed } = mockAnalytics;
  const maxPeak = Math.max(...peakHours.map((h) => h.patients));

  return (
    <div className="analytics-page">
      <div className="page-header">
        <div>
          <h1 className="headline">Analytics</h1>
          <p className="subtitle">Real-time overview of clinical performance and patient flow.</p>
        </div>
        <button className="export-btn">Download CSV</button>
      </div>

      <div className="grid-3" style={{ marginBottom: '1.5rem' }}>
        <Card>
          <div className="stat-header"><Users size={18} color="var(--color-primary)" /><span className="label-sm">Total Patients Handled</span></div>
          <div className="stat-value">{totalPatients}</div>
          <div className="stat-footer"><span className="trend-positive">{totalTrend}</span> vs avg</div>
        </Card>
        <Card>
          <div className="stat-header"><TrendingUp size={18} color="var(--color-secondary)" /><span className="label-sm">Avg Severity</span></div>
          <div className="stat-value">{avgSeverity}<span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--color-on-surface-variant)' }}>/10</span></div>
          <div className="stat-footer">Across all departments</div>
        </Card>
        <Card style={{ borderTop: '3px solid var(--color-error)' }}>
          <div className="stat-header"><AlertTriangle size={18} color="var(--color-error)" /><span className="label-sm">Emergency Cases</span></div>
          <div className="stat-value" style={{ color: 'var(--color-error)' }}>{String(emergencyCases).padStart(2, '0')}</div>
          <div className="stat-footer">Active now</div>
        </Card>
      </div>

      <div className="analytics-grid">
        <Card>
          <div className="section-header">
            <h3>Department Distribution</h3>
            <BarChart2 size={18} color="var(--color-on-surface-variant)" />
          </div>
          <div className="dept-bars">
            {departmentDistribution.map((d) => (
              <div key={d.name} className="dept-bar-row">
                <div className="dept-bar-label">
                  <span>{d.name}</span>
                  <span className="dept-count">{d.count} cases</span>
                </div>
                <div className="dept-bar-track">
                  <div
                    className="dept-bar-fill"
                    style={{ width: `${(d.count / 20) * 100}%`, backgroundColor: d.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="section-header"><h3>Patient Peak Hours</h3></div>
          <div className="peak-chart">
            {peakHours.map((h) => (
              <div key={h.hour} className="peak-bar-col">
                <div className="peak-bar-track">
                  <div
                    className="peak-bar-fill"
                    style={{ height: `${(h.patients / maxPeak) * 100}%` }}
                  />
                </div>
                <span className="peak-label">{h.hour.split(':')[0]}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <div className="section-header"><h3>Real-time Feed</h3></div>
          <div className="feed-list">
            {recentFeed.map((f, i) => (
              <div key={i} className="feed-item">
                <div className={`feed-dot feed-dot-${f.type}`} />
                <div className="feed-text">{f.text}</div>
                <div className="feed-time">{f.time}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AnalyticsPage;
