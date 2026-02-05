export const familyMembers = [
  {
    id: '1',
    name: 'John (You)',
    role: 'Admin',
    riskScore: 23,
    riskTrend: 'decreasing',
    lastActive: '2 min ago',
    devices: 3,
    threats: 2,
    protected: true,
    weeklyData: [45, 32, 28, 35, 23, 19, 23]
  },
  {
    id: '2',
    name: 'Sarah',
    role: 'Family',
    riskScore: 67,
    riskTrend: 'increasing',
    lastActive: '1 hour ago',
    devices: 2,
    threats: 5,
    protected: true,
    weeklyData: [34, 45, 52, 61, 58, 63, 67]
  },
  {
    id: '3',
    name: 'Michael',
    role: 'Family',
    riskScore: 45,
    riskTrend: 'stable',
    lastActive: '30 min ago',
    devices: 4,
    threats: 3,
    protected: true,
    weeklyData: [42, 48, 44, 47, 43, 46, 45]
  },
  {
    id: '4',
    name: 'Emma',
    role: 'Family',
    riskScore: 12,
    riskTrend: 'decreasing',
    lastActive: '5 min ago',
    devices: 1,
    threats: 0,
    protected: true,
    weeklyData: [28, 22, 18, 15, 14, 13, 12]
  }
];

export const threatTimeline = [
  { date: 'Mon', phishing: 12, malware: 5, intrusion: 2, scam: 8 },
  { date: 'Tue', phishing: 8, malware: 7, intrusion: 1, scam: 6 },
  { date: 'Wed', phishing: 15, malware: 3, intrusion: 4, scam: 10 },
  { date: 'Thu', phishing: 6, malware: 8, intrusion: 0, scam: 4 },
  { date: 'Fri', phishing: 18, malware: 2, intrusion: 3, scam: 12 },
  { date: 'Sat', phishing: 4, malware: 1, intrusion: 1, scam: 3 },
  { date: 'Sun', phishing: 7, malware: 4, intrusion: 2, scam: 5 }
];

export const threatDistribution = [
  { name: 'Phishing', value: 42, color: 'hsl(120, 100%, 50%)' },
  { name: 'Malware', value: 25, color: 'hsl(0, 100%, 58%)' },
  { name: 'Scam Calls', value: 20, color: 'hsl(38, 100%, 50%)' },
  { name: 'Intrusion', value: 8, color: 'hsl(213, 100%, 58%)' },
  { name: 'Other', value: 5, color: 'hsl(120, 30%, 50%)' }
];

export const activeEngagements = [
  {
    id: 'ENG-001',
    attackerId: 'ATK-7X2K9',
    persona: 'C-SUITE EXEC',
    phase: 'ENGAGE',
    duration: '47:23',
    messagesExchanged: 34,
    dataExtracted: '2.4 MB',
    threatLevel: 'high',
    origin: 'Russia',
    technique: 'Spear Phishing'
  },
  {
    id: 'ENG-002',
    attackerId: 'ATK-3M8P1',
    persona: 'SYS ADMIN',
    phase: 'EXTRACT',
    duration: '1:23:45',
    messagesExchanged: 67,
    dataExtracted: '5.7 MB',
    threatLevel: 'critical',
    origin: 'China',
    technique: 'Credential Harvesting'
  },
  {
    id: 'ENG-003',
    attackerId: 'ATK-9N4L7',
    persona: 'FINANCE DIR',
    phase: 'CLASSIFY',
    duration: '08:12',
    messagesExchanged: 8,
    dataExtracted: '0.3 MB',
    threatLevel: 'medium',
    origin: 'Nigeria',
    technique: 'BEC Fraud'
  }
];

export const uebaMetrics = {
  anomalies: 156,
  riskUsers: 23,
  sessions: 4521,
  alerts: 89
};

export const securityEvents = [
  { time: '14:32:01', event: 'Anomalous login detected', severity: 'high', user: 'admin_backup' },
  { time: '14:28:45', event: 'Data exfiltration attempt blocked', severity: 'critical', user: 'guest_vendor' },
  { time: '14:25:12', event: 'Privilege escalation detected', severity: 'high', user: 'service_account' },
  { time: '14:20:33', event: 'Unusual network traffic pattern', severity: 'medium', user: 'marketing_api' },
  { time: '14:15:08', event: 'Multiple failed auth attempts', severity: 'low', user: 'john.doe' }
];
