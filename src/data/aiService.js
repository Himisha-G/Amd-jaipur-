// Simulated AI service that mimics the FastAPI /analyze endpoint
const TRIAGE_TEMPLATES = [
  {
    symptoms: ['Chest Pain', 'Shortness of Breath', 'Sweating'],
    department: 'Cardiology',
    severity_score: 9.1,
    urgency: 'Immediate',
    recommended_doctor: 'Cardiologist',
    priority: 'EMERGENCY',
  },
  {
    symptoms: ['Fever', 'Cough', 'Fatigue'],
    department: 'General Medicine',
    severity_score: 4.5,
    urgency: 'Moderate',
    recommended_doctor: 'General Physician',
    priority: 'NORMAL',
  },
  {
    symptoms: ['Severe Headache', 'Nausea', 'Dizziness'],
    department: 'Neurology',
    severity_score: 6.8,
    urgency: 'Urgent',
    recommended_doctor: 'Neurologist',
    priority: 'NORMAL',
  },
];

export async function analyzePatient(text) {
  // Simulate API delay
  await new Promise((r) => setTimeout(r, 1800));

  const lower = text.toLowerCase();
  let template = TRIAGE_TEMPLATES[1];
  if (lower.includes('chest') || lower.includes('heart') || lower.includes('breath')) {
    template = TRIAGE_TEMPLATES[0];
  } else if (lower.includes('head') || lower.includes('dizz') || lower.includes('nausa')) {
    template = TRIAGE_TEMPLATES[2];
  }

  const triage = {
    ...template,
    patient_name: 'New Patient',
    duration: 'Reported by patient',
    notes: 'AI-generated triage based on patient description.',
  };

  const summary = `- Complaint: ${text.slice(0, 80)}${text.length > 80 ? '...' : ''}
- Key Symptoms: ${triage.symptoms.join(', ')}
- Duration: ${triage.duration}
- Severity: ${triage.severity_score}/10
- Suggested Department: ${triage.department}`;

  return { triage, summary };
}
