import { motion } from 'framer-motion';
import { Shield, ShieldAlert, TrendingUp, TrendingDown, Minus, Monitor } from 'lucide-react';
import { LineChart, Line, ResponsiveContainer } from 'recharts';

interface FamilyMemberCardProps {
  member: {
    id: string;
    name: string;
    role: string;
    riskScore: number;
    riskTrend: string;
    lastActive: string;
    devices: number;
    threats: number;
    protected: boolean;
    weeklyData: number[];
  };
  index: number;
}

const FamilyMemberCard = ({ member, index }: FamilyMemberCardProps) => {
  const getRiskColor = (score: number) => {
    if (score < 30) return 'text-primary';
    if (score < 60) return 'text-warning';
    return 'text-destructive';
  };

  const getRiskBg = (score: number) => {
    if (score < 30) return 'bg-primary/10 border-primary/30';
    if (score < 60) return 'bg-warning/10 border-warning/30';
    return 'bg-destructive/10 border-destructive/30';
  };

  const TrendIcon = member.riskTrend === 'increasing' 
    ? TrendingUp 
    : member.riskTrend === 'decreasing' 
      ? TrendingDown 
      : Minus;

  const chartData = member.weeklyData.map((value, i) => ({ value }));
  const chartColor = member.riskScore < 30 ? '#00ff44' : member.riskScore < 60 ? '#ffaa00' : '#ff2b2b';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className={`glass-panel p-4 hover:border-primary/50 transition-all cursor-pointer group`}
    >
      <div className="flex items-start justify-between mb-3">
        <div>
          <h3 className="font-display text-sm text-foreground group-hover:text-primary transition-colors">
            {member.name}
          </h3>
          <span className="text-xs text-muted-foreground">{member.role}</span>
        </div>
        {member.protected ? (
          <Shield className="text-primary" size={18} />
        ) : (
          <ShieldAlert className="text-destructive" size={18} />
        )}
      </div>

      <div className={`rounded-lg border p-3 mb-3 ${getRiskBg(member.riskScore)}`}>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs text-muted-foreground">Risk Score</span>
            <div className={`font-display text-2xl font-bold ${getRiskColor(member.riskScore)}`}>
              {member.riskScore}
            </div>
          </div>
          <div className="w-20 h-10">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke={chartColor}
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="flex items-center gap-1 mt-1">
          <TrendIcon size={12} className={getRiskColor(member.riskScore)} />
          <span className={`text-xs ${getRiskColor(member.riskScore)}`}>
            {member.riskTrend}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center">
        <div className="bg-background/50 rounded p-2">
          <Monitor size={14} className="mx-auto text-info mb-1" />
          <div className="text-xs font-mono">{member.devices}</div>
          <div className="text-[10px] text-muted-foreground">Devices</div>
        </div>
        <div className="bg-background/50 rounded p-2">
          <ShieldAlert size={14} className="mx-auto text-destructive mb-1" />
          <div className="text-xs font-mono">{member.threats}</div>
          <div className="text-[10px] text-muted-foreground">Threats</div>
        </div>
        <div className="bg-background/50 rounded p-2 col-span-1">
          <div className="text-[10px] text-muted-foreground mb-1">Active</div>
          <div className="text-xs font-mono text-primary">{member.lastActive}</div>
        </div>
      </div>
    </motion.div>
  );
};

export default FamilyMemberCard;
