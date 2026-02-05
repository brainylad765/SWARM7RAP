import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Shield, ShieldAlert, BarChart3, Users, Zap, 
  TrendingUp, AlertTriangle, Bell, Settings, 
  Plus, HelpCircle, Info
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import CodeRain from '@/components/CodeRain';
import FamilyMemberCard from '@/components/FamilyMemberCard';
import WelcomeDialog from '@/components/WelcomeDialog';
import SystemFlowchart from '@/components/SystemFlowchart';
import { familyMembers, threatTimeline, threatDistribution } from '@/lib/mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showWelcome, setShowWelcome] = useState(true);
  const [showFlowchart, setShowFlowchart] = useState(false);

  useEffect(() => {
    const hideWelcome = localStorage.getItem('swarm7rap-hide-welcome');
    if (hideWelcome === 'true') {
      setShowWelcome(false);
    }
  }, []);

  const tabs = [
    { id: 'dashboard', label: 'DASHBOARD', icon: Shield },
    { id: 'analytics', label: 'ANALYTICS', icon: BarChart3 },
    { id: 'family', label: 'FAMILY NETWORK', icon: Users },
  ];

  const overallRisk = Math.round(
    familyMembers.reduce((acc, m) => acc + m.riskScore, 0) / familyMembers.length
  );

  return (
    <div className="min-h-screen bg-background relative">
      <CodeRain />
      <div className="scan-line" />

      {/* Header */}
      <header className="relative z-20 glass-panel border-b border-primary/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Shield className="text-primary" size={24} />
                <span className="font-display text-lg text-primary tracking-wider">
                  SWARM<span className="text-destructive">7</span>RAP
                </span>
              </div>

              <nav className="hidden md:flex items-center gap-1 ml-8">
                {tabs.map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`
                      px-4 py-2 text-xs font-mono uppercase tracking-wider
                      transition-all duration-300 border-b-2
                      ${activeTab === tab.id 
                        ? 'text-primary border-primary' 
                        : 'text-muted-foreground border-transparent hover:text-primary/70'
                      }
                    `}
                  >
                    <tab.icon size={14} className="inline mr-2" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowFlowchart(true)}
                className="flex items-center gap-2 px-3 py-1.5 text-xs text-info border border-info/30 rounded hover:bg-info/10 transition-colors"
              >
                <Info size={14} />
                HOW IT WORKS
              </button>

              <button
                onClick={() => navigate('/swarm')}
                className="cyber-button text-sm py-2"
              >
                <Zap className="inline mr-2" size={14} />
                ENTER SWARMTRAP
              </button>

              <button className="relative text-muted-foreground hover:text-primary transition-colors">
                <Bell size={20} />
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-destructive rounded-full text-[10px] flex items-center justify-center">
                  3
                </span>
              </button>

              <button className="text-muted-foreground hover:text-primary transition-colors">
                <Settings size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Welcome Dialog */}
        <AnimatePresence>
          {showWelcome && (
            <WelcomeDialog onClose={() => setShowWelcome(false)} />
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Status Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="glass-panel-strong p-6 col-span-2"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="font-display text-sm text-muted-foreground">PERSONAL SECURITY STATUS</h2>
                    <Shield className="text-primary" size={20} />
                  </div>
                  <div className="flex items-end gap-4">
                    <div className="text-5xl font-display text-primary font-bold">{overallRisk}</div>
                    <div className="pb-2">
                      <div className="text-xs text-muted-foreground">Risk Score</div>
                      <div className="flex items-center gap-1 text-primary text-sm">
                        <TrendingUp size={14} />
                        <span>-12% this week</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 h-2 bg-background rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${100 - overallRisk}%` }}
                      transition={{ duration: 1, delay: 0.5 }}
                      className="h-full bg-gradient-to-r from-primary to-primary/50"
                    />
                  </div>
                  <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                    <span>Protected</span>
                    <span>At Risk</span>
                  </div>
                </motion.div>

                {[
                  { label: 'Threats Blocked', value: '147', icon: ShieldAlert, trend: '+23', color: 'destructive' },
                  { label: 'Active Agents', value: '10/10', icon: Zap, trend: 'All Systems', color: 'primary' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    className="glass-panel p-6"
                  >
                    <stat.icon className={`text-${stat.color} mb-2`} size={20} />
                    <div className="text-2xl font-display text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                    <div className={`text-xs text-${stat.color} mt-2`}>{stat.trend}</div>
                  </motion.div>
                ))}
              </div>

              {/* Family Network Grid */}
              <div className="mb-8">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-display text-lg text-primary">FAMILY NETWORK</h2>
                  <button className="text-xs text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                    <Plus size={14} />
                    Add Member
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {familyMembers.map((member, i) => (
                    <FamilyMemberCard key={member.id} member={member} index={i} />
                  ))}
                </div>
              </div>

              {/* Quick Threat Timeline */}
              <div className="glass-panel p-6">
                <h3 className="font-display text-sm text-muted-foreground mb-4">RECENT THREAT ACTIVITY</h3>
                <div className="h-48">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={threatTimeline}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(120, 30%, 20%)" />
                      <XAxis dataKey="date" stroke="hsl(120, 30%, 50%)" fontSize={10} />
                      <YAxis stroke="hsl(120, 30%, 50%)" fontSize={10} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(120, 15%, 8%)',
                          border: '1px solid hsl(120, 100%, 50%)',
                          borderRadius: '4px'
                        }}
                      />
                      <Area type="monotone" dataKey="phishing" stackId="1" stroke="#00ff44" fill="#00ff44" fillOpacity={0.3} />
                      <Area type="monotone" dataKey="malware" stackId="1" stroke="#ff2b2b" fill="#ff2b2b" fillOpacity={0.3} />
                      <Area type="monotone" dataKey="scam" stackId="1" stroke="#ffaa00" fill="#ffaa00" fillOpacity={0.3} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'analytics' && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            >
              {/* Threat Timeline */}
              <div className="glass-panel p-6">
                <h3 className="font-display text-lg text-primary mb-4">PERSONAL THREAT TIMELINE</h3>
                <div className="h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={threatTimeline}>
                      <CartesianGrid strokeDasharray="3 3" stroke="hsl(120, 30%, 20%)" />
                      <XAxis dataKey="date" stroke="hsl(120, 30%, 50%)" fontSize={10} />
                      <YAxis stroke="hsl(120, 30%, 50%)" fontSize={10} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: 'hsl(120, 15%, 8%)',
                          border: '1px solid hsl(120, 100%, 50%)',
                          borderRadius: '4px'
                        }}
                      />
                      <Area type="monotone" dataKey="phishing" stroke="#00ff44" fill="#00ff44" fillOpacity={0.4} name="Phishing" />
                      <Area type="monotone" dataKey="malware" stroke="#ff2b2b" fill="#ff2b2b" fillOpacity={0.4} name="Malware" />
                      <Area type="monotone" dataKey="intrusion" stroke="#2b8cff" fill="#2b8cff" fillOpacity={0.4} name="Intrusion" />
                      <Area type="monotone" dataKey="scam" stroke="#ffaa00" fill="#ffaa00" fillOpacity={0.4} name="Scam" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Threat Distribution */}
              <div className="glass-panel p-6">
                <h3 className="font-display text-lg text-primary mb-4">THREAT DISTRIBUTION</h3>
                <div className="flex items-center">
                  <div className="w-48 h-48">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={threatDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={50}
                          outerRadius={80}
                          dataKey="value"
                          stroke="none"
                        >
                          {threatDistribution.map((entry, index) => (
                            <Cell key={index} fill={entry.color} />
                          ))}
                        </Pie>
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex-1 space-y-3">
                    {threatDistribution.map((item, i) => (
                      <div key={i} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded" style={{ backgroundColor: item.color }} />
                          <span className="text-sm">{item.name}</span>
                        </div>
                        <span className="font-mono text-sm text-muted-foreground">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'family' && (
            <motion.div
              key="family"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-display text-xl text-primary">FAMILY NETWORK MANAGEMENT</h2>
                <button className="cyber-button">
                  <Plus className="inline mr-2" size={14} />
                  ADD FAMILY MEMBER
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {familyMembers.map((member, i) => (
                  <FamilyMemberCard key={member.id} member={member} index={i} />
                ))}

                {/* Add Device Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 }}
                  className="glass-panel p-6 border-dashed border-2 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-colors min-h-[280px]"
                >
                  <Plus className="text-muted-foreground mb-2" size={32} />
                  <span className="text-sm text-muted-foreground">Link New Device</span>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Flowchart Modal */}
      <AnimatePresence>
        {showFlowchart && (
          <SystemFlowchart onClose={() => setShowFlowchart(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Dashboard;
