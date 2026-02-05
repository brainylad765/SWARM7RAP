import { motion } from 'framer-motion';
import { Agent } from '@/lib/agents';

interface AgentNodeProps {
  agent: Agent;
  position: { x: number; y: number };
  isCenter?: boolean;
  onClick?: () => void;
}

const statusColors = {
  active: 'bg-primary',
  idle: 'bg-muted-foreground',
  processing: 'bg-info',
  alert: 'bg-destructive'
};

const AgentNode = ({ agent, position, isCenter, onClick }: AgentNodeProps) => {
  const size = isCenter ? 120 : 70;

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={{
        left: `calc(50% + ${position.x}px - ${size / 2}px)`,
        top: `calc(50% + ${position.y}px - ${size / 2}px)`,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: Math.random() * 0.5, duration: 0.5 }}
      whileHover={{ scale: 1.1 }}
      onClick={onClick}
    >
      <div
        className={`relative rounded-full border-2 border-primary/50 flex items-center justify-center glass-panel node-pulse ${isCenter ? 'glass-panel-strong' : ''}`}
        style={{ width: size, height: size }}
      >
        <div className={`absolute -top-1 -right-1 w-3 h-3 rounded-full ${statusColors[agent.status]}`}>
          {agent.status === 'processing' && (
            <motion.div
              className="absolute inset-0 rounded-full bg-info"
              animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          )}
        </div>
        
        <div className="text-center px-2">
          <div className={`font-display font-bold text-primary ${isCenter ? 'text-xs' : 'text-[8px]'} leading-tight`}>
            {agent.name.split('-')[0]}
          </div>
          {isCenter && (
            <div className="text-[10px] text-muted-foreground mt-1">{agent.role}</div>
          )}
        </div>
      </div>

      {/* Connection lines */}
      {!isCenter && (
        <svg
          className="absolute pointer-events-none"
          style={{
            left: size / 2,
            top: size / 2,
            width: Math.abs(position.x) + 100,
            height: Math.abs(position.y) + 100,
            transform: `translate(${position.x > 0 ? -size / 2 : -Math.abs(position.x) - size / 2}px, ${position.y > 0 ? -size / 2 : -Math.abs(position.y) - size / 2}px)`
          }}
        >
          <line
            x1={position.x > 0 ? 0 : Math.abs(position.x)}
            y1={position.y > 0 ? 0 : Math.abs(position.y)}
            x2={position.x > 0 ? Math.abs(position.x) : 0}
            y2={position.y > 0 ? Math.abs(position.y) : 0}
            stroke="hsl(120 100% 50% / 0.3)"
            strokeWidth="1"
            strokeDasharray="4 4"
          />
        </svg>
      )}
    </motion.div>
  );
};

export default AgentNode;
