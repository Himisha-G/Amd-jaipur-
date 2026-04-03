import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { sendChatMessage, generateTriage } from '../data/geminiService';
import Card from '../components/Card';
import Button from '../components/Button';
import StatusBadge from '../components/StatusBadge';
import {
  Send, Brain, Loader, CheckCircle, User, Bot,
  Activity, ArrowRight, AlertCircle
} from 'lucide-react';
import './PatientIntakePage.css';

const STEPS = ['Chat with AI', 'Review Triage', 'Your Details', 'Confirm'];

const getSeverityStatus = (score) => {
  if (!score) return 'healthy';
  if (score >= 9) return 'critical';
  if (score >= 7) return 'warning';
  return 'healthy';
};

const INITIAL_MESSAGE = {
  role: 'assistant',
  content: "Hello! I'm your AI medical assistant. Please describe what's bothering you today — you can write in any language. Tell me your symptoms, how long you've had them, and anything else that feels relevant.",
  time: new Date(),
};

export default function PatientIntakePage({ addPatient }) {
  const navigate = useNavigate();
  const [step, setStep] = useState(0); // 0=chat, 1=triage, 2=details, 3=confirm
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [triageLoading, setTriageLoading] = useState(false);
  const [triage, setTriage] = useState(null);
  const [triageError, setTriageError] = useState('');
  const [form, setForm] = useState({
    name: '', age: '', gender: 'Male',
    bloodType: 'O Positive', weight: '', height: '', contact: '',
  });
  const bottomRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, chatLoading]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || chatLoading) return;
    setInput('');

    const userMsg = { role: 'user', content: text, time: new Date() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setChatLoading(true);

    try {
      const reply = await sendChatMessage(updated);
      setMessages([...updated, { role: 'assistant', content: reply, time: new Date() }]);
    } catch (e) {
      setMessages([...updated, {
        role: 'assistant',
        content: "Sorry, I'm having trouble connecting. Please check your internet and try again.",
        time: new Date(),
        error: true,
      }]);
    } finally {
      setChatLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const handleAnalyze = async () => {
    setTriageLoading(true);
    setTriageError('');
    try {
      const result = await generateTriage(messages);
      setTriage(result);
      setStep(1);
    } catch (e) {
      setTriageError('Failed to analyze symptoms. Please ensure you have described them clearly and try again.');
    } finally {
      setTriageLoading(false);
    }
  };

  const handleSubmit = () => {
    const id = `PAT-${String(Math.floor(Math.random() * 9000) + 1000)}`;
    const patient = {
      id,
      name: form.name || 'Anonymous Patient',
      age: parseInt(form.age) || 30,
      gender: form.gender,
      bloodType: form.bloodType,
      weight: form.weight ? `${form.weight} kg` : 'N/A',
      height: form.height ? `${form.height} cm` : 'N/A',
      contact: form.contact || 'N/A',
      arrivalTime: new Date().toISOString(),
      status: 'waiting',
      triage: {
        symptoms: triage.symptoms,
        department: triage.department,
        severity_score: triage.severity_score,
        urgency: triage.urgency,
        recommended_doctor: triage.recommended_doctor,
        duration: triage.duration,
        notes: triage.notes,
        priority: triage.priority,
      },
      summary: triage.summary,
      history: [],
      vitals: { heartRate: 'N/A', bloodPressure: 'N/A', spo2: 'N/A' },
      waitTime: triage.priority === 'EMERGENCY' ? 0 : 20 + Math.floor(Math.random() * 20),
      flagged: false,
      completed: false,
    };
    addPatient(patient);
    setStep(3);
    setTimeout(() => navigate(`/patients/${id}`), 2000);
  };

  return (
    <div className="intake-page">
      {/* Header */}
      <div className="page-header">
        <div>
          <h1 className="headline">Patient Intake</h1>
          <p className="subtitle">AI-powered symptom triage and smart queue registration.</p>
        </div>
      </div>

      {/* Steps */}
      <div className="steps-bar">
        {STEPS.map((s, i) => (
          <div key={i} className={`step-item ${step > i ? 'step-done' : ''} ${step === i ? 'step-active' : ''}`}>
            <div className="step-circle">
              {step > i ? <CheckCircle size={14} /> : i + 1}
            </div>
            <span>{s}</span>
          </div>
        ))}
      </div>

      {/* ── STEP 0: CHAT ── */}
      {step === 0 && (
        <div className="chat-layout">
          <div className="chat-container">
            <div className="chat-header">
              <div className="chat-bot-icon"><Brain size={20} /></div>
              <div>
                <div className="chat-bot-name">AI Medical Assistant</div>
                <div className="chat-bot-sub">Powered by Gemini · Any language supported</div>
              </div>
              <div className="chat-online-dot" />
            </div>

            <div className="chat-messages">
              {messages.map((msg, i) => (
                <div key={i} className={`chat-bubble-row ${msg.role === 'user' ? 'row-user' : 'row-bot'}`}>
                  {msg.role === 'assistant' && (
                    <div className="bubble-avatar bot-avatar"><Bot size={16} /></div>
                  )}
                  <div className={`chat-bubble ${msg.role === 'user' ? 'bubble-user' : 'bubble-bot'} ${msg.error ? 'bubble-error' : ''}`}>
                    {msg.content}
                    <div className="bubble-time">
                      {msg.time?.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                  {msg.role === 'user' && (
                    <div className="bubble-avatar user-avatar"><User size={16} /></div>
                  )}
                </div>
              ))}

              {chatLoading && (
                <div className="chat-bubble-row row-bot">
                  <div className="bubble-avatar bot-avatar"><Bot size={16} /></div>
                  <div className="chat-bubble bubble-bot typing-indicator">
                    <span /><span /><span />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            <div className="chat-input-area">
              {triageError && (
                <div className="triage-error"><AlertCircle size={16} />{triageError}</div>
              )}
              <div className="chat-input-row">
                <textarea
                  ref={inputRef}
                  className="chat-input"
                  placeholder="Describe your symptoms here... (press Enter to send)"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  rows={2}
                />
                <button className="chat-send-btn" onClick={sendMessage} disabled={chatLoading || !input.trim()}>
                  <Send size={18} />
                </button>
              </div>
              {messages.length >= 3 && (
                <Button
                  variant="primary"
                  style={{ width: '100%', marginTop: '0.75rem' }}
                  onClick={handleAnalyze}
                  disabled={triageLoading}
                >
                  {triageLoading
                    ? <><Loader size={16} className="spin" /> Analyzing with AI...</>
                    : <><Brain size={16} /> Analyze My Symptoms →</>}
                </Button>
              )}
            </div>
          </div>

          <div className="chat-sidebar">
            <Card>
              <div className="section-header"><h3>How this works</h3></div>
              <div className="how-steps">
                {[
                  { icon: '💬', text: 'Describe your symptoms in any language — the AI will understand.' },
                  { icon: '🧠', text: 'The AI may ask 1–2 follow-up questions to better understand your case.' },
                  { icon: '📋', text: "Once ready, click 'Analyze' to get your AI triage summary." },
                  { icon: '🏥', text: "Fill in your details and you'll be registered into the priority queue." },
                ].map((s, i) => (
                  <div key={i} className="how-step">
                    <span className="how-icon">{s.icon}</span>
                    <p>{s.text}</p>
                  </div>
                ))}
              </div>
            </Card>
            <Card style={{ background: 'linear-gradient(135deg, #fff0f0, #fff)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <AlertCircle size={18} color="var(--color-error)" />
                <strong style={{ fontSize: '0.875rem', color: 'var(--color-error)' }}>Emergency?</strong>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--color-on-surface-variant)', lineHeight: 1.6 }}>
                If you are experiencing a medical emergency such as chest pain, severe breathing difficulty, or sudden loss of consciousness — please call <strong>911</strong> immediately or go to the nearest ER.
              </p>
            </Card>
          </div>
        </div>
      )}

      {/* ── STEP 1: TRIAGE RESULT ── */}
      {step === 1 && triage && (
        <div className="triage-review">
          <Card floating className="triage-result-card">
            <div className="triage-result-header">
              <div>
                <div className="label-sm" style={{ color: 'var(--color-primary)', marginBottom: '0.4rem' }}>AI Triage Summary</div>
                <h2 className="headline">{triage.complaint}</h2>
              </div>
              <StatusBadge
                status={getSeverityStatus(triage.severity_score)}
                label={triage.priority === 'EMERGENCY' ? '⚠ EMERGENCY' : triage.urgency}
              />
            </div>

            <div className="triage-grid">
              <div className="triage-info-block">
                <span className="field-label">Department</span>
                <div className="dept-pill">
                  <Activity size={14} />
                  {triage.department}
                </div>
              </div>
              <div className="triage-info-block">
                <span className="field-label">Severity Score</span>
                <div className={`big-score score-${getSeverityStatus(triage.severity_score)}`}>
                  {triage.severity_score}<span style={{ fontSize: '1rem', opacity: 0.5 }}>/10</span>
                </div>
              </div>
              <div className="triage-info-block">
                <span className="field-label">Recommended Doctor</span>
                <strong>{triage.recommended_doctor}</strong>
              </div>
              <div className="triage-info-block">
                <span className="field-label">Duration</span>
                <strong>{triage.duration}</strong>
              </div>
            </div>

            <div className="triage-symptoms-section">
              <span className="field-label">Extracted Symptoms</span>
              <div className="symptom-chips" style={{ marginTop: '0.5rem' }}>
                {triage.symptoms.map((s, i) => <span key={i} className="symptom-chip">{s}</span>)}
              </div>
            </div>

            <div className="triage-summary-box">
              <span className="field-label" style={{ color: 'var(--color-primary)' }}>Clinical Summary</span>
              <pre className="triage-summary-pre">{triage.summary}</pre>
            </div>

            {triage.notes && (
              <div className="triage-notes">
                <span className="field-label">AI Notes</span>
                <p>{triage.notes}</p>
              </div>
            )}
          </Card>

          <div className="triage-actions">
            <Button variant="secondary" onClick={() => setStep(0)}>← Re-describe Symptoms</Button>
            <Button variant="primary" onClick={() => setStep(2)}>
              Continue to Details <ArrowRight size={16} />
            </Button>
          </div>
        </div>
      )}

      {/* ── STEP 2: PATIENT DETAILS ── */}
      {step === 2 && (
        <div className="details-layout">
          <Card floating>
            <h3 className="headline" style={{ marginBottom: '1.5rem' }}>Your Personal Details</h3>
            <div className="form-grid">
              {[
                { label: 'Full Name *', key: 'name', type: 'text', placeholder: 'John Doe' },
                { label: 'Age *', key: 'age', type: 'number', placeholder: '35' },
                { label: 'Contact Number', key: 'contact', type: 'tel', placeholder: '+1 (555) 000-0000' },
                { label: 'Weight (kg)', key: 'weight', type: 'number', placeholder: '70' },
                { label: 'Height (cm)', key: 'height', type: 'number', placeholder: '175' },
              ].map(({ label, key, type, placeholder }) => (
                <div key={key} className="form-field">
                  <label>{label}</label>
                  <input
                    type={type}
                    placeholder={placeholder}
                    value={form[key]}
                    onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  />
                </div>
              ))}
              <div className="form-field">
                <label>Gender</label>
                <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                  <option>Male</option><option>Female</option><option>Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>Blood Type</label>
                <select value={form.bloodType} onChange={(e) => setForm({ ...form, bloodType: e.target.value })}>
                  {['A Positive', 'A Negative', 'B Positive', 'B Negative', 'AB Positive', 'AB Negative', 'O Positive', 'O Negative'].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Mini triage recap */}
            <div className="triage-recap">
              <span className="field-label">Your Case Summary</span>
              <div className="recap-row">
                <StatusBadge status={getSeverityStatus(triage?.severity_score)} label={triage?.urgency} />
                <span>{triage?.department} · Severity {triage?.severity_score}/10</span>
              </div>
            </div>

            <div className="intake-actions" style={{ marginTop: '1.5rem' }}>
              <Button variant="secondary" onClick={() => setStep(1)}>← Back</Button>
              <Button variant="primary" onClick={handleSubmit} disabled={!form.name || !form.age}>
                <CheckCircle size={16} /> Register & Join Queue
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* ── STEP 3: CONFIRM ── */}
      {step === 3 && (
        <Card floating className="confirm-card">
          <div className="confirm-icon">✅</div>
          <h2 className="headline" style={{ textAlign: 'center' }}>You've been registered!</h2>
          <p style={{ textAlign: 'center', color: 'var(--color-on-surface-variant)', marginTop: '0.5rem' }}>
            You are now in the {triage?.department} queue. Severity: <strong>{triage?.severity_score}/10</strong>.
            Redirecting to your patient file…
          </p>
          <div className="confirm-loader">
            <Loader size={20} className="spin" color="var(--color-primary)" />
          </div>
        </Card>
      )}
    </div>
  );
}
