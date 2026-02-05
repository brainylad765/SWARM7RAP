import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Shield, Activity } from 'lucide-react';
import CodeRain from '@/components/CodeRain';
import AgentNode from '@/components/AgentNode';
import WorkflowDiagram from '@/components/WorkflowDiagram';
import EngagementCard from '@/components/EngagementCard';
import { AGENTS } from '@/lib/agents';
import { activeEngagements } from '@/lib/mockData';

const SwarmCommand = () => {
  const navigate = useNavigate();
  const [selectedAgent, setSelectedAgent] = useState<string | null>(null);
  const [showAdminPrompt, setShowAdminPrompt] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [adminError, setAdminError] = useState('');

  // Calculate positions for circular arrangement
  const getAgentPosition = (index: number, total: number, radius: number) => {
    const angle = (index / total) * 2 * Math.PI - Math.PI / 2;
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    };
  };

  const handleAdminAccess = () => {
    if (adminPassword === 'admin123' || adminPassword === 'swarm7rap') {
      navigate('/secure');
    } else {
      setAdminError('ACCESS DENIED - Invalid credentials');
      setTimeout(() => setAdminError(''), 3000);
    }
  };

  const centralAgent = AGENTS.find(a => a.id === 'sentinel-prime')!;
  const orbitAgents = AGENTS.filter(a => a.id !== 'sentinel-prime');

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      <CodeRain />
      <div className="scan-line" />

      {/* Header */}
      <header className="relative z-20 glass-panel border-b border-primary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/dashboard')}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft size={18} />
                <span className="text-sm">Back to Dashboard</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Shield className="text-primary" size={24} />
              <span className="font-display text-lg text-primary tracking-wider">
                SWARM COMMAND CENTER
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Activity className="text-primary animate-pulse" size={16} />
              <span>10 AGENTS ONLINE</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Agent Swarm Visualization */}
          <div className="lg:col-span-2">
            <div className="glass-panel p-6 mb-6">
              <h2 className="font-display text-lg text-primary mb-4">AGENT SWARM</h2>
              <div className="relative h-[500px]">
                {/* Central Agent */}
                <AgentNode
                  agent={centralAgent}
                  position={{ x: 0, y: 0 }}
                  isCenter
                  onClick={() => setSelectedAgent(centralAgent.id)}
                />

                {/* Orbiting Agents */}
                {orbitAgents.map((agent, i) => (
                  <AgentNode
                    key={agent.id}
                    agent={agent}
                    position={getAgentPosition(i, orbitAgents.length, 180)}
                    onClick={() => setSelectedAgent(agent.id)}
                  />
                ))}

                {/* Connection rings */}
                <svg className="absolute inset-0 pointer-events-none" style={{ left: '50%', top: '50%', transform: 'translate(-50%, -50%)' }}>
                  <circle cx="250" cy="250" r="180" fill="none" stroke="hsl(120 100% 50% / 0.1)" strokeWidth="1" strokeDasharray="4 4" />
                  <circle cx="250" cy="250" r="120" fill="none" stroke="hsl(120 100% 50% / 0.05)" strokeWidth="1" />
                </svg>
              </div>
            </div>

            {/* Workflow Diagram */}
            <div className="glass-panel p-6">
              <h3 className="font-display text-sm text-muted-foreground mb-4">7-PHASE WORKFLOW</h3>
              <WorkflowDiagram activePhase="engage" />
            </div>
          </div>

          {/* Right Panel */}
          <div className="space-y-6">
            {/* Agent Detail */}
            <AnimatePresence mode="wait">
              {selectedAgent && (
                <motion.div
                  key={selectedAgent}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="glass-panel-strong p-6"
                >
                  {(() => {
                    const agent = AGENTS.find(a => a.id === selectedAgent);
                    if (!agent) return null;
                    return (
                      <>
                        <div className="flex items-center justify-between mb-4">
                          <h3 className="font-display text-primary text-sm">{agent.name}</h3>
                          <span className={`px-2 py-0.5 rounded text-[10px] uppercase ${
                            agent.status === 'active' ? 'bg-primary/20 text-primary' :
                            agent.status === 'processing' ? 'bg-info/20 text-info' :
                            agent.status === 'alert' ? 'bg-destructive/20 text-destructive' :
                            'bg-muted text-muted-foreground'
                          }`}>
                            {agent.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">{agent.description}</p>
                        <div className="grid grid-cols-3 gap-2 text-center">
                          <div className="bg-background/50 rounded p-2">
                            <div className="text-lg font-display text-primary">{agent.metrics.tasksCompleted}</div>
                            <div className="text-[10px] text-muted-foreground">Tasks</div>
                          </div>
                          <div className="bg-background/50 rounded p-2">
                            <div className="text-lg font-display text-primary">{agent.metrics.accuracy}%</div>
                            <div className="text-[10px] text-muted-foreground">Accuracy</div>
                          </div>
                          <div className="bg-background/50 rounded p-2">
                            <div className="text-lg font-display text-primary">{agent.metrics.responseTime}ms</div>
                            <div className="text-[10px] text-muted-foreground">Response</div>
                          </div>
                        </div>
                      </>
                    );
                  })()}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Active Engagements */}
            <div className="glass-panel p-6">
              <h3 className="font-display text-sm text-muted-foreground mb-4">
                ACTIVE ENGAGEMENTS
                <span className="ml-2 text-primary">({activeEngagements.length})</span>
              </h3>
              <div className="space-y-4 max-h-[400px] overflow-auto scrollbar-cyber">
                {activeEngagements.map((engagement, i) => (
                  <EngagementCard key={engagement.id} engagement={engagement} index={i} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Admin Access Button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        onClick={() => setShowAdminPrompt(true)}
        className="fixed bottom-6 right-6 z-20 px-4 py-2 bg-destructive/10 border border-destructive/50 rounded text-destructive text-xs font-mono hover:bg-destructive/20 transition-colors flex items-center gap-2"
      >
        <Lock size={14} />
        ADMIN ACCESS
      </motion.button>

      {/* Admin Password Prompt */}
      <AnimatePresence>
        {showAdminPrompt && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center"
            onClick={() => setShowAdminPrompt(false)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={e => e.stopPropagation()}
              className="glass-panel-strong p-8 w-full max-w-md"
            >
              <div className="text-center mb-6">
                <Lock className="mx-auto text-destructive mb-3" size={40} />
                <h3 className="font-display text-lg text-primary">SECURE CHANNEL ACCESS</h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Enter administrator credentials to proceed
                </p>
              </div>

              <div className="space-y-4">
                <input
                  type="password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  placeholder="Enter access code..."
                  className="cyber-input w-full rounded"
                  onKeyDown={(e) => e.key === 'Enter' && handleAdminAccess()}
                />

                {adminError && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-destructive text-sm text-center font-mono"
                  >
                    {adminError}
                  </motion.div>
                )}

                <div className="flex gap-3">
                  <button
                    onClick={() => setShowAdminPrompt(false)}
                    className="flex-1 py-2 border border-muted text-muted-foreground rounded hover:border-primary/50 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAdminAccess}
                    className="flex-1 cyber-button-destructive"
                  >
                    ACCESS
                  </button>
                </div>
              </div>

              <p className="text-[10px] text-muted-foreground/50 text-center mt-4">
                Demo: Use "admin123" or "swarm7rap" to access
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default SwarmCommand;
