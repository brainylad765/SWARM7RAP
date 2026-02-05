import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Shield, AlertTriangle, Activity, Database,
  Brain, Factory, BookOpen, TrendingUp, Fingerprint,
  Zap, Eye, Lock
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import CodeRain from '@/components/CodeRain';
import NetworkVisualization from '@/components/NetworkVisualization';
import AttackSimulation from '@/components/AttackSimulation';
import { uebaMetrics, securityEvents } from '@/lib/mockData';

const SecureChannel = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('tactical');
  const [showSimulation, setShowSimulation] = useState(false);
  const [isVerified, setIsVerified] = useState(false);
  const [biometricProgress, setBiometricProgress] = useState(0);

  const tabs = [
    { id: 'tactical', label: 'Tactical Dashboard', icon: Shield },
    { id: 'ueba', label: 'UEBA Security', icon: Brain },
    { id: 'manufacturing', label: 'Manufacturing', icon: Factory },
    { id: 'knowledge', label: 'Knowledge Archive', icon: BookOpen },
    { id: 'predictive', label: 'Predictive Analytics', icon: TrendingUp },
  ];

  const handleBiometricScan = () => {
    setBiometricProgress(0);
    const interval = setInterval(() => {
      setBiometricProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsVerified(true);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const uebaChartData = [
    { time: '00:00', anomalies: 12, risk: 45 },
    { time: '04:00', anomalies: 8, risk: 32 },
    { time: '08:00', anomalies: 24, risk: 67 },
    { time: '12:00', anomalies: 18, risk: 54 },
    { time: '16:00', anomalies: 31, risk: 78 },
    { time: '20:00', anomalies: 15, risk: 41 },
  ];

  if (!isVerified) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center relative">
        <CodeRain />
        <div className="scan-line" />

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="glass-panel-strong p-8 text-center max-w-md relative z-10"
        >
          <Lock className="mx-auto text-destructive mb-4" size={48} />
          <h2 className="font-display text-xl text-primary mb-2">BIOMETRIC VERIFICATION</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Secondary authentication required for Secure Channel access
          </p>

          <div className="relative mb-6">
            <motion.div
              className="w-32 h-32 mx-auto rounded-full border-2 border-primary/30 flex items-center justify-center cursor-pointer hover:border-primary/60 transition-colors"
              onClick={handleBiometricScan}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Fingerprint 
                className={biometricProgress > 0 ? 'text-primary' : 'text-muted-foreground'} 
                size={64} 
              />
              {biometricProgress > 0 && biometricProgress < 100 && (
                <svg className="absolute inset-0" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="48"
                    fill="none"
                    stroke="hsl(120, 100%, 50%)"
                    strokeWidth="2"
                    strokeDasharray={`${biometricProgress * 3} 300`}
                    strokeLinecap="round"
                    transform="rotate(-90 50 50)"
                  />
                </svg>
              )}
            </motion.div>
          </div>

          <p className="text-xs text-muted-foreground">
            {biometricProgress === 0 
              ? 'Click to simulate biometric scan'
              : biometricProgress < 100 
                ? `Scanning... ${biometricProgress}%`
                : 'Verified - Accessing Secure Channel...'}
          </p>

          <button
            onClick={() => navigate('/swarm')}
            className="mt-6 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            ← Return to Command Center
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <CodeRain />
      <div className="scan-line" />

      {/* Header */}
      <header className="relative z-20 glass-panel border-b border-destructive/30">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate('/swarm')}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
              >
                <ArrowLeft size={18} />
                <span className="text-sm">Exit Secure Channel</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <Shield className="text-destructive" size={24} />
              <span className="font-display text-lg text-destructive tracking-wider">
                SECURE CHANNEL
              </span>
              <span className="ml-2 px-2 py-0.5 bg-destructive/20 text-destructive text-xs rounded">
                CLASSIFIED
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <Eye className="text-primary" size={14} />
              <span className="text-muted-foreground">ADMIN ACCESS GRANTED</span>
            </div>
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <div className="relative z-20 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  px-4 py-3 text-xs font-mono uppercase tracking-wider whitespace-nowrap
                  transition-all duration-300 border-b-2 flex items-center gap-2
                  ${activeTab === tab.id 
                    ? 'text-primary border-primary bg-primary/5' 
                    : 'text-muted-foreground border-transparent hover:text-primary/70'
                  }
                `}
              >
                <tab.icon size={14} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="relative z-10 container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'tactical' && (
            <motion.div
              key="tactical"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Network Visualization */}
              <div className="glass-panel p-6 mb-6">
                <h2 className="font-display text-lg text-primary mb-4">3D NETWORK TOPOLOGY</h2>
                <NetworkVisualization />
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Active Threats', value: '7', icon: AlertTriangle, color: 'destructive' },
                  { label: 'Data Captured', value: '47.2 GB', icon: Database, color: 'info' },
                  { label: 'Intel Reports', value: '156', icon: BookOpen, color: 'primary' },
                  { label: 'System Health', value: '99.7%', icon: Activity, color: 'primary' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-panel p-4"
                  >
                    <stat.icon className={`text-${stat.color} mb-2`} size={20} />
                    <div className="text-2xl font-display text-foreground">{stat.value}</div>
                    <div className="text-xs text-muted-foreground">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              {/* Attack Simulation Button */}
              <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => setShowSimulation(true)}
                className="w-full cyber-button-destructive py-6 text-lg flex items-center justify-center gap-3"
              >
                <Zap size={24} />
                SIMULATE ATTACK
              </motion.button>
            </motion.div>
          )}

          {activeTab === 'ueba' && (
            <motion.div
              key="ueba"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* UEBA Overview */}
              <div className="grid grid-cols-4 gap-4 mb-6">
                {[
                  { label: 'Anomalies Detected', value: uebaMetrics.anomalies, color: 'warning' },
                  { label: 'High-Risk Users', value: uebaMetrics.riskUsers, color: 'destructive' },
                  { label: 'Sessions Analyzed', value: uebaMetrics.sessions.toLocaleString(), color: 'info' },
                  { label: 'Active Alerts', value: uebaMetrics.alerts, color: 'destructive' },
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-panel p-4"
                  >
                    <div className={`text-3xl font-display text-${stat.color}`}>{stat.value}</div>
                    <div className="text-xs text-muted-foreground mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                {/* Anomaly Chart */}
                <div className="glass-panel p-6">
                  <h3 className="font-display text-sm text-muted-foreground mb-4">BEHAVIORAL ANOMALIES</h3>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={uebaChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(120, 30%, 20%)" />
                        <XAxis dataKey="time" stroke="hsl(120, 30%, 50%)" fontSize={10} />
                        <YAxis stroke="hsl(120, 30%, 50%)" fontSize={10} />
                        <Tooltip
                          contentStyle={{
                            backgroundColor: 'hsl(120, 15%, 8%)',
                            border: '1px solid hsl(120, 100%, 50%)',
                            borderRadius: '4px'
                          }}
                        />
                        <Area type="monotone" dataKey="anomalies" stroke="#ffaa00" fill="#ffaa00" fillOpacity={0.3} />
                        <Area type="monotone" dataKey="risk" stroke="#ff2b2b" fill="#ff2b2b" fillOpacity={0.3} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Security Events */}
                <div className="glass-panel p-6">
                  <h3 className="font-display text-sm text-muted-foreground mb-4">RECENT SECURITY EVENTS</h3>
                  <div className="space-y-3 max-h-64 overflow-auto scrollbar-cyber">
                    {securityEvents.map((event, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`p-3 rounded border-l-4 ${
                          event.severity === 'critical' ? 'border-l-destructive bg-destructive/5' :
                          event.severity === 'high' ? 'border-l-destructive/70 bg-destructive/5' :
                          event.severity === 'medium' ? 'border-l-warning bg-warning/5' :
                          'border-l-info bg-info/5'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs text-muted-foreground">{event.time}</span>
                          <span className={`text-[10px] px-2 py-0.5 rounded uppercase ${
                            event.severity === 'critical' ? 'bg-destructive/20 text-destructive' :
                            event.severity === 'high' ? 'bg-destructive/10 text-destructive' :
                            event.severity === 'medium' ? 'bg-warning/20 text-warning' :
                            'bg-info/20 text-info'
                          }`}>
                            {event.severity}
                          </span>
                        </div>
                        <p className="text-sm text-foreground mt-1">{event.event}</p>
                        <p className="text-xs text-muted-foreground">User: {event.user}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'manufacturing' && (
            <motion.div
              key="manufacturing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-20"
            >
              <Factory className="mx-auto text-muted-foreground mb-4" size={64} />
              <h2 className="font-display text-xl text-primary mb-2">MANUFACTURING OT SECURITY</h2>
              <p className="text-muted-foreground">
                ICS/SCADA honeypot integration module - Coming Soon
              </p>
            </motion.div>
          )}

          {activeTab === 'knowledge' && (
            <motion.div
              key="knowledge"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-20"
            >
              <BookOpen className="mx-auto text-muted-foreground mb-4" size={64} />
              <h2 className="font-display text-xl text-primary mb-2">KNOWLEDGE ARCHIVE</h2>
              <p className="text-muted-foreground">
                Threat intelligence database and case files - Coming Soon
              </p>
            </motion.div>
          )}

          {activeTab === 'predictive' && (
            <motion.div
              key="predictive"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center py-20"
            >
              <TrendingUp className="mx-auto text-muted-foreground mb-4" size={64} />
              <h2 className="font-display text-xl text-primary mb-2">PREDICTIVE ANALYTICS</h2>
              <p className="text-muted-foreground">
                ML-powered threat forecasting module - Coming Soon
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Attack Simulation Modal */}
      <AnimatePresence>
        {showSimulation && (
          <AttackSimulation onClose={() => setShowSimulation(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default SecureChannel;
