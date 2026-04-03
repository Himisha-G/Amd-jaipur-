import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import { ArrowLeft, Heart, Activity, Droplets, CheckCircle, Flag, AlertTriangle } from 'lucide-react';
import './PatientFilePage.css';

const getSeverityStatus = (score) => {
  if (score >= 9) return 'critical';
  if (score >= 7) return 'warning';
  return 'healthy';
};

const PatientFilePage = ({ patients, updatePatient }) => {
  const { id } = useParams();
  const patient = patients.find((p) => p.id === id);
  const [docNotes, setDocNotes] = useState('');

  if (!patient) return (
    <div style={{ padding: '3rem', textAlign: 'center' }}>
      <p>Patient not found.</p>
      <Link to="/patients"><Button variant="primary" style={{ marginTop: '1rem' }}>← Back to Queue</Button></Link>
    </div>
  );

  const { triage, summary, history, vitals } = patient;

  return (
    <div className="patient-file-page">
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/patients" className="breadcrumb-link">
          <ArrowLeft size={16} /> Triage Queue
        </Link>
        <span className="breadcrumb-sep">/</span>
        <span>{patient.name}</span>
      </div>

      {/* Emergency Banner */}
      {triage.priority === 'EMERGENCY' && (
        <div className="emergency-banner-file">
          <AlertTriangle size={20} />
          <strong>EMERGENCY PATIENT</strong> — Severity {triage.severity_score}/10. Immediate intervention required.
        </div>
      )}

      <div className="file-grid">
        {/* Left Column */}
        <div className="file-left">
          {/* Patient Identity Card */}
          <Card floating className="identity-card">
            <div className="identity-header">
              <div className={`large-avatar ${triage.priority === 'EMERGENCY' ? 'large-avatar-em' : ''}`}>
                {patient.name.charAt(0)}
              </div>
              <div className="identity-info">
                <h2 className="headline">{patient.name}</h2>
                <span className="patient-id-tag">{patient.id}</span>
              </div>
            </div>
            <div className="identity-fields">
              <div className="identity-field">
                <span className="field-label">Age / Gender</span>
                <span>{patient.age} / {patient.gender}</span>
              </div>
              <div className="identity-field">
                <span className="field-label">Blood Type</span>
                <span style={{ fontWeight: 700, color: 'var(--color-error)' }}>{patient.bloodType}</span>
              </div>
              <div className="identity-field">
                <span className="field-label">Weight</span>
                <span>{patient.weight}</span>
              </div>
              <div className="identity-field">
                <span className="field-label">Height</span>
                <span>{patient.height}</span>
              </div>
            </div>

            <div className="primary-dept">
              <span className="label-sm" style={{ color: 'var(--color-on-surface-variant)' }}>Primary Department</span>
              <div className="dept-badge">
                <Activity size={16} />
                {triage.department}
              </div>
            </div>
          </Card>

          {/* Patient Manifestation */}
          <Card>
            <div className="section-header"><h3>Patient Manifestation</h3></div>

            <span className="label-sm" style={{ color: 'var(--color-on-surface-variant)', display: 'block', marginBottom: '0.75rem' }}>Reported Symptoms</span>
            <div className="symptom-chips">
              {triage.symptoms.map((s, i) => (
                <span key={i} className="symptom-chip">{s}</span>
              ))}
            </div>

            <span className="label-sm" style={{ color: 'var(--color-on-surface-variant)', display: 'block', margin: '1.25rem 0 0.75rem' }}>Reported Severity</span>
            <div className="severity-bar-container">
              <div className="severity-bar-track">
                <div
                  className="severity-bar-fill"
                  style={{ width: `${(triage.severity_score / 10) * 100}%` }}
                />
              </div>
              <div className="severity-bar-labels">
                <span>Mild</span><span>Moderate</span><span>Critical</span>
              </div>
            </div>
          </Card>

          {/* Clinical Context (History) */}
          {history.length > 0 && (
            <Card>
              <div className="section-header"><h3>Clinical Context</h3></div>
              {history.map((h, i) => (
                <div key={i} className="history-item">
                  <div className="history-dot" />
                  <div>
                    <div className="history-name">{h.name}</div>
                    <div className="history-note">{h.note}</div>
                  </div>
                </div>
              ))}
            </Card>
          )}

          {/* Doctor Notes */}
          <Card>
            <div className="section-header"><h3>Practitioner Observations</h3></div>
            <textarea
              className="doctor-notes"
              placeholder="Add clinical notes here..."
              value={docNotes}
              onChange={(e) => setDocNotes(e.target.value)}
            />
          </Card>
        </div>

        {/* Right Column */}
        <div className="file-right">
          {/* AI Clinical Summary */}
          <Card floating className="ai-summary-card">
            <div className="section-header">
              <h3>AI Diagnostic Summary</h3>
              <StatusBadge status={getSeverityStatus(triage.severity_score)} label={`${triage.severity_score}/10`} />
            </div>
            <div className="summary-section">
              <span className="label-sm summary-section-label">Chief Complaint</span>
              <p className="summary-text">{summary.split('\n')[0].replace('- Complaint: ', '')}</p>
            </div>
            <div className="summary-section">
              <span className="label-sm summary-section-label">Duration</span>
              <p className="summary-text">{triage.duration}</p>
            </div>
            <div className="summary-section">
              <span className="label-sm summary-section-label">Department Recommendation</span>
              <p className="summary-text">{triage.recommended_doctor} — {triage.department}</p>
            </div>
            <div className="summary-section">
              <span className="label-sm summary-section-label">AI Notes</span>
              <p className="summary-text">{triage.notes}</p>
            </div>
          </Card>

          {/* Vitals */}
          <Card>
            <div className="section-header"><h3>Vitals Summary</h3></div>
            <div className="vitals-list">
              <div className="vital-row">
                <Heart size={18} color="var(--color-error)" />
                <span className="vital-label">Heart Rate</span>
                <span className="vital-value">{vitals.heartRate}</span>
              </div>
              <div className="vital-row">
                <Activity size={18} color="var(--color-primary)" />
                <span className="vital-label">Blood Pressure</span>
                <span className="vital-value">{vitals.bloodPressure}</span>
              </div>
              <div className="vital-row">
                <Droplets size={18} color="var(--color-secondary)" />
                <span className="vital-label">SpO₂</span>
                <span className="vital-value">{vitals.spo2}</span>
              </div>
            </div>
          </Card>

          {/* Doctor Actions */}
          <Card>
            <div className="section-header"><h3>Doctor Actions</h3></div>
            <div className="doctor-actions">
              <Button
                variant={patient.completed ? 'secondary' : 'primary'}
                style={{ width: '100%' }}
                onClick={() => updatePatient(patient.id, { completed: !patient.completed })}
              >
                <CheckCircle size={16} />
                {patient.completed ? 'Reopen Case' : 'Mark as Completed'}
              </Button>
              <Button
                variant="secondary"
                style={{ width: '100%' }}
                onClick={() => updatePatient(patient.id, { flagged: !patient.flagged })}
              >
                <Flag size={16} />
                {patient.flagged ? 'Remove Follow-up Flag' : 'Flag for Follow-up'}
              </Button>
              <Button variant="tertiary" style={{ width: '100%' }}>
                Generate Prescription (AI)
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PatientFilePage;
