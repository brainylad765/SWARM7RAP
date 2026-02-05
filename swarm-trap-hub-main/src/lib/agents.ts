export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  status: 'active' | 'idle' | 'processing' | 'alert';
  metrics: {
    tasksCompleted: number;
    accuracy: number;
    responseTime: number;
  };
}

export const AGENTS: Agent[] = [
  {
    id: 'sentinel-prime',
    name: 'SENTINEL-PRIME',
    role: 'Master Orchestrator',
    description: 'Central command unit coordinating all agent activities and system-wide decisions',
    status: 'active',
    metrics: { tasksCompleted: 1247, accuracy: 99.8, responseTime: 12 }
  },
  {
    id: 'pattern-hunter',
    name: 'PATTERN-HUNTER',
    role: 'Threat Pattern Analyzer',
    description: 'Identifies attack signatures and behavioral patterns from network traffic',
    status: 'processing',
    metrics: { tasksCompleted: 3421, accuracy: 97.2, responseTime: 45 }
  },
  {
    id: 'persona-crafter',
    name: 'PERSONA-CRAFTER',
    role: 'Identity Generator',
    description: 'Creates and manages 7 distinct honeypot personas to engage attackers',
    status: 'active',
    metrics: { tasksCompleted: 892, accuracy: 98.5, responseTime: 23 }
  },
  {
    id: 'engagement-master',
    name: 'ENGAGEMENT-MASTER',
    role: 'Conversation Driver',
    description: 'Maintains realistic dialogues with threat actors to extend engagement',
    status: 'active',
    metrics: { tasksCompleted: 2156, accuracy: 96.7, responseTime: 8 }
  },
  {
    id: 'evidence-extractor',
    name: 'EVIDENCE-EXTRACTOR',
    role: 'Data Harvester',
    description: 'Collects and preserves digital evidence for forensic analysis',
    status: 'processing',
    metrics: { tasksCompleted: 1876, accuracy: 99.1, responseTime: 156 }
  },
  {
    id: 'compliance-guard',
    name: 'COMPLIANCE-GUARD',
    role: 'Legal Monitor',
    description: 'Ensures all operations comply with legal frameworks and regulations',
    status: 'idle',
    metrics: { tasksCompleted: 567, accuracy: 100, responseTime: 34 }
  },
  {
    id: 'swarm-coordinator',
    name: 'SWARM-COORDINATOR',
    role: 'Agent Synchronizer',
    description: 'Manages inter-agent communication and task distribution',
    status: 'active',
    metrics: { tasksCompleted: 4523, accuracy: 99.4, responseTime: 5 }
  },
  {
    id: 'behavior-predictor',
    name: 'BEHAVIOR-PREDICTOR',
    role: 'Tactic Forecaster',
    description: 'Predicts attacker next moves using ML behavioral models',
    status: 'processing',
    metrics: { tasksCompleted: 1234, accuracy: 94.8, responseTime: 89 }
  },
  {
    id: 'report-architect',
    name: 'REPORT-ARCHITECT',
    role: 'Case Builder',
    description: 'Compiles comprehensive threat reports and evidence packages',
    status: 'idle',
    metrics: { tasksCompleted: 342, accuracy: 99.9, responseTime: 234 }
  },
  {
    id: 'system-vigil',
    name: 'SYSTEM-VIGIL',
    role: 'Security Monitor',
    description: 'Monitors system integrity and defends against counter-attacks',
    status: 'active',
    metrics: { tasksCompleted: 8765, accuracy: 99.7, responseTime: 3 }
  }
];

export const WORKFLOW_PHASES = [
  { id: 'detect', name: 'DETECT', description: 'Initial threat detection and alerting' },
  { id: 'classify', name: 'CLASSIFY', description: 'Categorize threat type and severity' },
  { id: 'persona', name: 'PERSONA', description: 'Deploy appropriate honeypot identity' },
  { id: 'engage', name: 'ENGAGE', description: 'Maintain realistic interaction' },
  { id: 'extract', name: 'EXTRACT', description: 'Harvest intelligence and evidence' },
  { id: 'validate', name: 'VALIDATE', description: 'Verify data integrity and compliance' },
  { id: 'report', name: 'REPORT', description: 'Generate actionable intelligence report' }
];

export const PERSONAS = [
  { id: 'exec', name: 'C-SUITE EXEC', type: 'High-Value Target' },
  { id: 'admin', name: 'SYS ADMIN', type: 'Technical Access' },
  { id: 'finance', name: 'FINANCE DIR', type: 'Financial Data' },
  { id: 'hr', name: 'HR MANAGER', type: 'Employee Data' },
  { id: 'vendor', name: 'VENDOR REP', type: 'Supply Chain' },
  { id: 'intern', name: 'NEW INTERN', type: 'Low Awareness' },
  { id: 'it', name: 'IT SUPPORT', type: 'Credential Access' }
];
