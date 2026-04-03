export const mockAnalytics = {
  totalPatients: 42,
  totalTrend: '+12%',
  avgSeverity: 3.4,
  emergencyCases: 7,
  departmentDistribution: [
    { name: 'Cardiology', count: 14, color: 'var(--color-primary)' },
    { name: 'Neurology', count: 10, color: 'var(--color-secondary)' },
    { name: 'Orthopedics', count: 12, color: 'var(--color-tertiary)' },
    { name: 'General Medicine', count: 6, color: 'var(--color-outline)' },
  ],
  peakHours: [
    { hour: '08:00', patients: 3 },
    { hour: '09:00', patients: 8 },
    { hour: '10:00', patients: 12 },
    { hour: '11:00', patients: 10 },
    { hour: '12:00', patients: 6 },
    { hour: '13:00', patients: 4 },
    { hour: '14:00', patients: 9 },
    { hour: '15:00', patients: 7 },
    { hour: '16:00', patients: 5 },
  ],
  recentFeed: [
    { type: 'emergency', text: 'New Emergency Admission — Marcus Rodriguez', time: '2 min ago' },
    { type: 'info', text: 'Data Sync Complete — Cardiology Lab Results', time: '14 min ago' },
    { type: 'success', text: 'Patient Eleanor Pena marked as Completed', time: '1 hour ago' },
    { type: 'warning', text: 'Follow-up flagged for Eleanor Pena', time: '1 hour ago' },
  ],
};
