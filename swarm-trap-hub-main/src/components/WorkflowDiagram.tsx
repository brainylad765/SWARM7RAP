import { motion } from 'framer-motion';
import { WORKFLOW_PHASES } from '@/lib/agents';

interface WorkflowDiagramProps {
  activePhase?: string;
  compact?: boolean;
}

const WorkflowDiagram = ({ activePhase, compact = false }: WorkflowDiagramProps) => {
  return (
    <div className={`w-full ${compact ? 'py-2' : 'py-4'}`}>
      <div className="flex items-center justify-between relative">
        {/* Connection line */}
        <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-primary/20" />
        <motion.div 
          className="absolute left-0 top-1/2 h-0.5 bg-primary"
          initial={{ width: '0%' }}
          animate={{ 
            width: activePhase 
              ? `${(WORKFLOW_PHASES.findIndex(p => p.id === activePhase) + 1) / WORKFLOW_PHASES.length * 100}%`
              : '0%'
          }}
          transition={{ duration: 0.5 }}
        />

        {WORKFLOW_PHASES.map((phase, index) => {
          const isActive = phase.id === activePhase;
          const isPast = activePhase && WORKFLOW_PHASES.findIndex(p => p.id === activePhase) > index;

          return (
            <motion.div
              key={phase.id}
              className="relative z-10 flex flex-col items-center"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div
                className={`
                  ${compact ? 'w-8 h-8 text-[8px]' : 'w-12 h-12 text-xs'}
                  rounded-lg border-2 flex items-center justify-center font-display font-bold
                  transition-all duration-300
                  ${isActive 
                    ? 'border-primary bg-primary text-primary-foreground node-active' 
                    : isPast 
                      ? 'border-primary/50 bg-primary/20 text-primary'
                      : 'border-muted bg-background text-muted-foreground'
                  }
                `}
              >
                {index + 1}
              </div>
              <span className={`
                ${compact ? 'text-[8px] mt-1' : 'text-xs mt-2'}
                font-mono
                ${isActive ? 'text-primary' : 'text-muted-foreground'}
              `}>
                {phase.name}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default WorkflowDiagram;
