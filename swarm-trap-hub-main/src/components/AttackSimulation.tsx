import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Play, AlertTriangle, Shield, Target, MessageSquare, Database, CheckCircle, FileText } from 'lucide-react';
import { WORKFLOW_PHASES, AGENTS } from '@/lib/agents';

interface AttackSimulationProps {
  onClose: () => void;
}

const simulationSteps = [
  {
    phase: 'detect',
    title: 'THREAT DETECTED',
    agent: 'PATTERN-HUNTER',
    description: 'Anomalous connection attempt identified from IP 185.220.101.xxx',
    details: ['Port scan detected on honeypot subnet', 'Signature matches known APT group', 'Triggering swarm alert protocol'],
    icon: AlertTriangle,
    color: 'text-destructive'
  },
  {
    phase: 'classify',
    title: 'THREAT CLASSIFIED',
    agent: 'BEHAVIOR-PREDICTOR',
    description: 'Attack vector: Spear phishing with credential harvesting intent',
    details: ['Confidence: 94.7%', 'Attack sophistication: HIGH', 'Predicted next move: Lateral movement attempt'],
    icon: Target,
    color: 'text-warning'
  },
  {
    phase: 'persona',
    title: 'PERSONA DEPLOYED',
    agent: 'PERSONA-CRAFTER',
    description: 'Activating "C-SUITE EXEC" honeypot identity',
    details: ['Identity: CFO persona active', 'Fake credentials generated', 'Decoy file system mounted'],
    icon: Shield,
    color: 'text-info'
  },
  {
    phase: 'engage',
    title: 'ENGAGEMENT ACTIVE',
    agent: 'ENGAGEMENT-MASTER',
    description: 'Maintaining realistic conversation with threat actor',
    details: ['Response latency: Human-like (2-5s)', 'Typos injected for realism', 'Building rapport with attacker'],
    icon: MessageSquare,
    color: 'text-primary'
  },
  {
    phase: 'extract',
    title: 'DATA EXTRACTION',
    agent: 'EVIDENCE-EXTRACTOR',
    description: 'Harvesting intelligence from attacker communications',
    details: ['Attacker tools identified', 'C2 infrastructure mapped', 'Cryptocurrency wallet captured'],
    icon: Database,
    color: 'text-info'
  },
  {
    phase: 'validate',
    title: 'VALIDATION COMPLETE',
    agent: 'COMPLIANCE-GUARD',
    description: 'All evidence collection verified as legally compliant',
    details: ['Chain of custody maintained', 'No entrapment violations', 'GDPR/CCPA compliant'],
    icon: CheckCircle,
    color: 'text-primary'
  },
  {
    phase: 'report',
    title: 'REPORT GENERATED',
    agent: 'REPORT-ARCHITECT',
    description: 'Comprehensive threat intelligence report compiled',
    details: ['47 IOCs extracted', 'Attribution confidence: 87%', 'Recommended actions generated'],
    icon: FileText,
    color: 'text-primary'
  }
];

const AttackSimulation = ({ onClose }: AttackSimulationProps) => {
  const [currentStep, setCurrentStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  const startSimulation = () => {
    setIsRunning(true);
    setCurrentStep(0);
    setLogs([`[${new Date().toLocaleTimeString()}] SIMULATION INITIATED`]);
  };

  useEffect(() => {
    if (isRunning && currentStep >= 0 && currentStep < simulationSteps.length) {
      const step = simulationSteps[currentStep];
      const timer = setTimeout(() => {
        setLogs(prev => [
          ...prev,
          `[${new Date().toLocaleTimeString()}] ${step.agent}: ${step.title}`,
          ...step.details.map(d => `  → ${d}`)
        ]);
        
        if (currentStep < simulationSteps.length - 1) {
          setCurrentStep(prev => prev + 1);
        } else {
          setIsRunning(false);
          setLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] SIMULATION COMPLETE - THREAT NEUTRALIZED`]);
        }
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [currentStep, isRunning]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-background/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-4xl glass-panel-strong p-6 max-h-[90vh] overflow-auto scrollbar-cyber"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl text-primary">ATTACK SIMULATION</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-primary">
            <X size={20} />
          </button>
        </div>

        {currentStep < 0 ? (
          <div className="text-center py-12">
            <AlertTriangle className="mx-auto text-destructive mb-4" size={64} />
            <h3 className="font-display text-lg mb-2">Ready to Simulate Attack?</h3>
            <p className="text-muted-foreground text-sm mb-6">
              This will demonstrate the complete 7-phase honeypot engagement workflow
            </p>
            <button onClick={startSimulation} className="cyber-button-destructive">
              <Play className="inline mr-2" size={16} />
              INITIATE SIMULATION
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6">
            {/* Phase visualization */}
            <div>
              <h4 className="font-display text-sm text-muted-foreground mb-4">PHASE PROGRESSION</h4>
              <div className="space-y-3">
                {simulationSteps.map((step, index) => {
                  const Icon = step.icon;
                  const isActive = index === currentStep;
                  const isPast = index < currentStep;

                  return (
                    <motion.div
                      key={step.phase}
                      initial={{ opacity: 0.3 }}
                      animate={{ 
                        opacity: isPast || isActive ? 1 : 0.3,
                        scale: isActive ? 1.02 : 1
                      }}
                      className={`p-3 rounded-lg border ${
                        isActive 
                          ? 'border-primary bg-primary/10' 
                          : isPast 
                            ? 'border-primary/30 bg-primary/5' 
                            : 'border-muted bg-background'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <Icon size={20} className={isActive || isPast ? step.color : 'text-muted'} />
                        <div className="flex-1">
                          <div className={`font-display text-xs ${isActive ? 'text-primary' : isPast ? 'text-primary/70' : 'text-muted-foreground'}`}>
                            {step.title}
                          </div>
                          <div className="text-[10px] text-muted-foreground">{step.agent}</div>
                        </div>
                        {isActive && (
                          <motion.div
                            animate={{ opacity: [1, 0.5, 1] }}
                            transition={{ duration: 1, repeat: Infinity }}
                            className="w-2 h-2 rounded-full bg-primary"
                          />
                        )}
                        {isPast && (
                          <CheckCircle size={16} className="text-primary" />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Live log */}
            <div>
              <h4 className="font-display text-sm text-muted-foreground mb-4">LIVE FEED</h4>
              <div className="bg-background/80 border border-border rounded-lg p-4 h-96 overflow-auto scrollbar-cyber font-mono text-xs">
                {logs.map((log, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`mb-1 ${log.startsWith('  →') ? 'text-muted-foreground pl-4' : 'text-primary'}`}
                  >
                    {log}
                  </motion.div>
                ))}
                <span className="typing-cursor">▊</span>
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default AttackSimulation;
