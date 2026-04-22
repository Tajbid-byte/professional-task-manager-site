
import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Timer } from 'lucide-react';
import { cn } from '../../utils/cn';

export const PomodoroTimer: React.FC<{ isCollapsed?: boolean }> = ({ isCollapsed }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'break'>('work');
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const handleComplete = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setIsActive(false);
    
    // Notify user
    const audio = new Audio('https://assets.mixkit.co/active_storage/sfx/2869/2869-preview.mp3');
    audio.play().catch(() => {});

    if (mode === 'work') {
      setMode('break');
      setTimeLeft(5 * 60);
    } else {
      setMode('work');
      setTimeLeft(25 * 60);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setMode('work');
    setTimeLeft(25 * 60);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  if (isCollapsed) {
    return (
      <div className="flex flex-col items-center py-4 border-t border-slate-800">
        <button 
          onClick={toggleTimer}
          className={cn(
            "p-2 rounded-full",
            isActive ? "bg-red-500/20 text-red-400" : "bg-indigo-500/20 text-indigo-400"
          )}
        >
          <Timer className="h-5 w-5" />
        </button>
      </div>
    );
  }

  return (
    <div className="p-4 border-t border-slate-800">
      <div className="bg-slate-800/50 rounded-xl p-3 border border-slate-700">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Timer className="h-4 w-4 text-indigo-400" />
            <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
              {mode === 'work' ? 'Focus Session' : 'Short Break'}
            </span>
          </div>
          <button 
            onClick={resetTimer}
            className="text-slate-500 hover:text-white transition-colors"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
        
        <div className="text-2xl font-mono font-bold text-center text-white mb-3">
          {formatTime(timeLeft)}
        </div>

        <div className="flex gap-2">
          <button
            onClick={toggleTimer}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-1.5 rounded-lg text-xs font-medium transition-all",
              isActive 
                ? "bg-amber-500/20 text-amber-400 hover:bg-amber-500/30" 
                : "bg-indigo-600 text-white hover:bg-indigo-700"
            )}
          >
            {isActive ? (
              <>
                <Pause className="h-3 w-3" /> Pause
              </>
            ) : (
              <>
                <Play className="h-3 w-3" /> Start
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
