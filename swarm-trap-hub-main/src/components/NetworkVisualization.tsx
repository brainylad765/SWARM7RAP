import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Node {
  id: string;
  x: number;
  y: number;
  type: 'honeypot' | 'attacker' | 'data' | 'agent';
  label: string;
}

interface Edge {
  from: string;
  to: string;
  active: boolean;
}

const NetworkVisualization = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 800, height: 400 });

  useEffect(() => {
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      setDimensions({ width, height });
    }
  }, []);

  const centerX = dimensions.width / 2;
  const centerY = dimensions.height / 2;

  const nodes: Node[] = [
    { id: 'honeypot', x: centerX, y: centerY, type: 'honeypot', label: 'HONEYPOT' },
    { id: 'attacker1', x: centerX - 200, y: centerY - 100, type: 'attacker', label: 'ATK-7X2K' },
    { id: 'attacker2', x: centerX - 180, y: centerY + 120, type: 'attacker', label: 'ATK-3M8P' },
    { id: 'attacker3', x: centerX + 220, y: centerY - 80, type: 'attacker', label: 'ATK-9N4L' },
    { id: 'data1', x: centerX + 150, y: centerY + 100, type: 'data', label: 'DATA FLOW' },
    { id: 'agent1', x: centerX - 80, y: centerY - 150, type: 'agent', label: 'SENTINEL' },
    { id: 'agent2', x: centerX + 80, y: centerY - 150, type: 'agent', label: 'HUNTER' },
  ];

  const edges: Edge[] = [
    { from: 'attacker1', to: 'honeypot', active: true },
    { from: 'attacker2', to: 'honeypot', active: true },
    { from: 'attacker3', to: 'honeypot', active: false },
    { from: 'honeypot', to: 'data1', active: true },
    { from: 'agent1', to: 'honeypot', active: true },
    { from: 'agent2', to: 'honeypot', active: true },
  ];

  const getNodeColor = (type: string) => {
    switch (type) {
      case 'honeypot': return 'hsl(120, 100%, 50%)';
      case 'attacker': return 'hsl(0, 100%, 58%)';
      case 'data': return 'hsl(213, 100%, 58%)';
      case 'agent': return 'hsl(38, 100%, 50%)';
      default: return 'hsl(120, 100%, 50%)';
    }
  };

  return (
    <div ref={containerRef} className="relative w-full h-96 bg-background/50 rounded-lg border border-border overflow-hidden">
      <svg width="100%" height="100%" className="absolute inset-0">
        {/* Grid lines */}
        <defs>
          <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="hsl(120, 100%, 50%)" strokeWidth="0.5" opacity="0.1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />

        {/* Edges */}
        {edges.map((edge, i) => {
          const fromNode = nodes.find(n => n.id === edge.from);
          const toNode = nodes.find(n => n.id === edge.to);
          if (!fromNode || !toNode) return null;

          return (
            <g key={i}>
              <motion.line
                x1={fromNode.x}
                y1={fromNode.y}
                x2={toNode.x}
                y2={toNode.y}
                stroke={edge.active ? getNodeColor(fromNode.type) : 'hsl(120, 30%, 30%)'}
                strokeWidth="2"
                strokeDasharray={edge.active ? "0" : "5,5"}
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: i * 0.2 }}
              />
              {edge.active && (
                <motion.circle
                  r="4"
                  fill={getNodeColor(fromNode.type)}
                  initial={{ x: fromNode.x, y: fromNode.y }}
                  animate={{
                    x: [fromNode.x, toNode.x],
                    y: [fromNode.y, toNode.y]
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, i) => (
        <motion.div
          key={node.id}
          className="absolute transform -translate-x-1/2 -translate-y-1/2"
          style={{ left: node.x, top: node.y }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: i * 0.1 }}
        >
          <div
            className={`
              relative rounded-full flex items-center justify-center
              ${node.type === 'honeypot' ? 'w-20 h-20' : 'w-12 h-12'}
            `}
            style={{
              backgroundColor: `${getNodeColor(node.type)}20`,
              border: `2px solid ${getNodeColor(node.type)}`,
              boxShadow: `0 0 20px ${getNodeColor(node.type)}50`
            }}
          >
            <span 
              className="text-[8px] font-display font-bold text-center"
              style={{ color: getNodeColor(node.type) }}
            >
              {node.label}
            </span>
            
            {/* Pulse effect for active nodes */}
            {(node.type === 'honeypot' || node.type === 'agent') && (
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{ border: `1px solid ${getNodeColor(node.type)}` }}
                animate={{ scale: [1, 1.5], opacity: [0.5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            )}
          </div>
        </motion.div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex gap-4 text-xs">
        {[
          { type: 'honeypot', label: 'Honeypot' },
          { type: 'attacker', label: 'Attacker' },
          { type: 'agent', label: 'Agent' },
          { type: 'data', label: 'Data Flow' }
        ].map(item => (
          <div key={item.type} className="flex items-center gap-1">
            <div 
              className="w-3 h-3 rounded-full" 
              style={{ backgroundColor: getNodeColor(item.type) }}
            />
            <span className="text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NetworkVisualization;
