import { motion } from 'framer-motion';
import { X, Shield, Brain, Users, MessageSquare, Database, Scale, GitBranch, TrendingUp, FileText, Eye, Network } from 'lucide-react';
import { AGENTS, WORKFLOW_PHASES } from '@/lib/agents';

interface SystemFlowchartProps {
  onClose: () => void;
}

const SystemFlowchart = ({ onClose }: SystemFlowchartProps) => {
  const agentIcons: Record<string, any> = {
    'sentinel-prime': Shield,
    'pattern-hunter': Brain,
    'persona-crafter': Users,
    'engagement-master': MessageSquare,
    'evidence-extractor': Database,
    'compliance-guard': Scale,
    'swarm-coordinator': GitBranch,
    'behavior-predictor': TrendingUp,
    'report-architect': FileText,
    'system-vigil': Eye
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 overflow-auto scrollbar-cyber"
    >
      <div className="container mx-auto p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-display text-3xl text-primary mb-2">SWARM7RAP ARCHITECTURE</h1>
            <p className="text-muted-foreground">Complete System Overview & UEBA Integration</p>
          </div>
          <button onClick={onClose} className="cyber-button">
            <X className="inline mr-2" size={16} />
            CLOSE
          </button>
        </div>

        {/* System Overview */}
        <div className="glass-panel p-6 mb-8">
          <h2 className="font-display text-lg text-primary mb-4">WHAT IS SWARM7RAP?</h2>
          <p className="text-muted-foreground mb-4">
            SWARM7RAP is an advanced AI-powered honeypot management system that uses a coordinated swarm of 10 specialized AI agents 
            to detect, engage, and extract intelligence from cyber threats. Unlike traditional security systems that simply block attacks, 
            SWARM7RAP creates realistic decoy environments to trap attackers, gather evidence, and generate actionable threat intelligence.
          </p>
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-primary/5 border border-primary/30 rounded-lg p-4">
              <Network className="text-primary mb-2" size={24} />
              <h3 className="font-display text-sm text-primary mb-1">Honeypot Network</h3>
              <p className="text-xs text-muted-foreground">Dynamic decoy infrastructure that mimics real systems</p>
            </div>
            <div className="bg-info/5 border border-info/30 rounded-lg p-4">
              <Brain className="text-info mb-2" size={24} />
              <h3 className="font-display text-sm text-info mb-1">AI Swarm Intelligence</h3>
              <p className="text-xs text-muted-foreground">10 specialized agents working in coordination</p>
            </div>
            <div className="bg-warning/5 border border-warning/30 rounded-lg p-4">
              <TrendingUp className="text-warning mb-2" size={24} />
              <h3 className="font-display text-sm text-warning mb-1">UEBA Analytics</h3>
              <p className="text-xs text-muted-foreground">User Entity Behavior Analytics for anomaly detection</p>
            </div>
          </div>
        </div>

        {/* UEBA Section */}
        <div className="glass-panel p-6 mb-8">
          <h2 className="font-display text-lg text-warning mb-4">UEBA SECURITY INTEGRATION</h2>
          <p className="text-muted-foreground mb-4">
            User and Entity Behavior Analytics (UEBA) forms the backbone of our threat detection system. 
            By establishing behavioral baselines for every user and entity, we can identify anomalous activities 
            that may indicate compromise, insider threats, or sophisticated attacks.
          </p>
          <div className="grid grid-cols-4 gap-4">
            {[
              { label: 'Behavioral Modeling', desc: 'ML models learn normal patterns for each user' },
              { label: 'Anomaly Detection', desc: 'Real-time deviation scoring and alerting' },
              { label: 'Risk Scoring', desc: 'Dynamic risk scores based on behavior changes' },
              { label: 'Threat Correlation', desc: 'Connect related events across the network' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-background/50 border border-border rounded-lg p-4"
              >
                <div className="text-sm font-display text-primary mb-2">{item.label}</div>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Agent Grid */}
        <div className="glass-panel p-6 mb-8">
          <h2 className="font-display text-lg text-primary mb-4">AI AGENT SWARM</h2>
          <div className="grid grid-cols-5 gap-4">
            {AGENTS.map((agent, i) => {
              const Icon = agentIcons[agent.id] || Shield;
              return (
                <motion.div
                  key={agent.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="bg-background/50 border border-primary/30 rounded-lg p-4 hover:border-primary/60 transition-colors"
                >
                  <Icon className="text-primary mb-2" size={20} />
                  <h3 className="font-display text-[10px] text-primary mb-1">{agent.name}</h3>
                  <p className="text-[9px] text-muted-foreground mb-2">{agent.role}</p>
                  <p className="text-[8px] text-muted-foreground/70">{agent.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Workflow */}
        <div className="glass-panel p-6 mb-8">
          <h2 className="font-display text-lg text-primary mb-4">7-PHASE ENGAGEMENT WORKFLOW</h2>
          <div className="flex items-stretch justify-between gap-4">
            {WORKFLOW_PHASES.map((phase, i) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 bg-background/50 border border-primary/30 rounded-lg p-4 relative"
              >
                <div className="font-display text-2xl text-primary/30 absolute top-2 right-2">{i + 1}</div>
                <h3 className="font-display text-sm text-primary mb-2">{phase.name}</h3>
                <p className="text-xs text-muted-foreground">{phase.description}</p>
                {i < WORKFLOW_PHASES.length - 1 && (
                  <div className="absolute -right-3 top-1/2 transform -translate-y-1/2 text-primary z-10">→</div>
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Use Cases */}
        <div className="glass-panel p-6">
          <h2 className="font-display text-lg text-primary mb-4">DEPLOYMENT SCENARIOS</h2>
          <div className="grid grid-cols-3 gap-6">
            <div className="border-l-4 border-primary pl-4">
              <h3 className="font-display text-sm text-primary mb-2">Enterprise Security</h3>
              <p className="text-xs text-muted-foreground">
                Deploy across corporate networks to trap APT groups, identify insider threats, and gather CTI
              </p>
            </div>
            <div className="border-l-4 border-info pl-4">
              <h3 className="font-display text-sm text-info mb-2">Family Protection</h3>
              <p className="text-xs text-muted-foreground">
                Shield family members from phishing, scams, and social engineering attacks with AI guardians
              </p>
            </div>
            <div className="border-l-4 border-warning pl-4">
              <h3 className="font-display text-sm text-warning mb-2">Manufacturing OT</h3>
              <p className="text-xs text-muted-foreground">
                Protect industrial control systems with specialized ICS/SCADA honeypots and threat detection
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default SystemFlowchart;
