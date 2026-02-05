import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Lightbulb } from 'lucide-react';
import { Button } from '@/components/ui/button';

const tips = [
  {
    title: 'Welcome to SWARM7RAP',
    content: 'Your AI-powered honeypot defense system. Navigate through the dashboard to monitor your family\'s security.'
  },
  {
    title: 'Family Network',
    content: 'View and manage all connected family members. Each card shows their real-time risk score and threat history.'
  },
  {
    title: 'Enter the Swarm',
    content: 'Access the Command Center to see our 10 AI agents working together to trap and analyze threats.'
  },
  {
    title: 'UEBA Analytics',
    content: 'User Entity Behavior Analytics helps identify anomalous behavior patterns that could indicate compromise.'
  }
];

interface WelcomeDialogProps {
  onClose: () => void;
}

const WelcomeDialog = ({ onClose }: WelcomeDialogProps) => {
  const [currentTip, setCurrentTip] = useState(0);
  const [dontShow, setDontShow] = useState(false);

  const handleNext = () => {
    if (currentTip < tips.length - 1) {
      setCurrentTip(prev => prev + 1);
    } else {
      handleClose();
    }
  };

  const handleClose = () => {
    if (dontShow) {
      localStorage.setItem('swarm7rap-hide-welcome', 'true');
    }
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 0.95 }}
      className="absolute top-16 right-4 w-80 glass-panel-strong p-4 z-50"
    >
      <button
        onClick={handleClose}
        className="absolute top-3 right-3 text-muted-foreground hover:text-primary transition-colors"
      >
        <X size={16} />
      </button>

      <div className="flex items-center gap-2 mb-3">
        <Lightbulb className="text-warning" size={18} />
        <span className="text-xs text-muted-foreground">
          Tip {currentTip + 1} of {tips.length}
        </span>
      </div>

      <h3 className="font-display text-primary text-sm mb-2">
        {tips[currentTip].title}
      </h3>
      <p className="text-xs text-muted-foreground mb-4">
        {tips[currentTip].content}
      </p>

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-xs text-muted-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={dontShow}
            onChange={(e) => setDontShow(e.target.checked)}
            className="w-3 h-3 accent-primary"
          />
          Don't show again
        </label>

        <Button
          onClick={handleNext}
          size="sm"
          className="bg-primary/10 border border-primary text-primary hover:bg-primary hover:text-primary-foreground text-xs"
        >
          {currentTip < tips.length - 1 ? 'Next Tip' : 'Got it'}
          <ChevronRight size={14} className="ml-1" />
        </Button>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-1 mt-3">
        {tips.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              i === currentTip ? 'bg-primary' : 'bg-muted'
            }`}
          />
        ))}
      </div>
    </motion.div>
  );
};

export default WelcomeDialog;
