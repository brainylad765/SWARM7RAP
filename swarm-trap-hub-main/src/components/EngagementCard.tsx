import { motion } from 'framer-motion';
import { Globe, MessageSquare, Database, Clock, AlertTriangle } from 'lucide-react';
import WorkflowDiagram from './WorkflowDiagram';

interface Engagement {
  id: string;
  attackerId: string;
  persona: string;
  phase: string;
  duration: string;
  messagesExchanged: number;
  dataExtracted: string;
  threatLevel: string;
  origin: string;
  technique: string;
}

interface EngagementCardProps {
  engagement: Engagement;
  index: number;
}

const threatColors = {
  low: 'border-primary/30 bg-primary/5',
  medium: 'border-warning/30 bg-warning/5',
  high: 'border-destructive/30 bg-destructive/5',
  critical: 'border-destructive bg-destructive/10'
};

const EngagementCard = ({ engagement, index }: EngagementCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`glass-panel p-4 border-l-4 ${
        engagement.threatLevel === 'critical' ? 'border-l-destructive' :
        engagement.threatLevel === 'high' ? 'border-l-destructive/70' :
        engagement.threatLevel === 'medium' ? 'border-l-warning' :
        'border-l-primary'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="font-mono text-xs text-muted-foreground">{engagement.id}</span>
          <span className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase ${
            engagement.threatLevel === 'critical' ? 'bg-destructive/20 text-destructive' :
            engagement.threatLevel === 'high' ? 'bg-destructive/10 text-destructive' :
            engagement.threatLevel === 'medium' ? 'bg-warning/20 text-warning' :
            'bg-primary/20 text-primary'
          }`}>
            {engagement.threatLevel}
          </span>
        </div>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Clock size={12} />
          {engagement.duration}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-3">
        <div>
          <span className="text-[10px] text-muted-foreground">Attacker ID</span>
          <div className="font-mono text-xs text-destructive">{engagement.attackerId}</div>
        </div>
        <div>
          <span className="text-[10px] text-muted-foreground">Persona</span>
          <div className="font-mono text-xs text-primary">{engagement.persona}</div>
        </div>
        <div className="flex items-center gap-2">
          <Globe size={12} className="text-info" />
          <span className="text-xs">{engagement.origin}</span>
        </div>
        <div className="flex items-center gap-2">
          <AlertTriangle size={12} className="text-warning" />
          <span className="text-xs">{engagement.technique}</span>
        </div>
      </div>

      <WorkflowDiagram activePhase={engagement.phase.toLowerCase()} compact />

      <div className="flex items-center justify-between mt-3 pt-3 border-t border-border/50">
        <div className="flex items-center gap-1 text-xs">
          <MessageSquare size={12} className="text-info" />
          <span>{engagement.messagesExchanged} msgs</span>
        </div>
        <div className="flex items-center gap-1 text-xs">
          <Database size={12} className="text-primary" />
          <span>{engagement.dataExtracted} extracted</span>
        </div>
      </div>
    </motion.div>
  );
};

export default EngagementCard;
