'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

type ScoreGaugeProps = {
  score: number;
};

const ScoreGauge = ({ score }: ScoreGaugeProps) => {
  const [displayScore, setDisplayScore] = useState(0);

  const radius = 85;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (displayScore / 100) * circumference;

  useEffect(() => {
    let animationFrameId: number;
    const animateScore = (timestamp: number) => {
      if (displayScore < score) {
        setDisplayScore(prev => Math.min(prev + score / 60, score)); // Animate over ~1s
        animationFrameId = requestAnimationFrame(animateScore);
      } else {
        setDisplayScore(score);
      }
    };
    animationFrameId = requestAnimationFrame(animateScore);
    return () => cancelAnimationFrame(animationFrameId);
  }, [score, displayScore]);

  const scoreColor =
    score >= 75
      ? 'text-green-400'
      : score >= 40
      ? 'text-yellow-400'
      : 'text-red-400';
  
  const scoreGlow =
    score >= 75
      ? 'shadow-[0_0_15px_rgba(74,222,128,0.7)]'
      : score >= 40
      ? 'shadow-[0_0_15px_rgba(250,204,21,0.7)]'
      : 'shadow-[0_0_15px_rgba(248,113,113,0.7)]';
      
  return (
    <div className="relative w-48 h-48 flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 200 200" transform="rotate(-90)">
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="hsl(var(--muted))"
          strokeWidth="15"
          fill="transparent"
        />
        <circle
          cx="100"
          cy="100"
          r={radius}
          stroke="currentColor"
          strokeWidth="15"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className={cn('transition-all duration-1000 ease-out', scoreColor)}
          style={{ transitionProperty: 'stroke-dashoffset' }}
        />
      </svg>
      <div className={cn("absolute flex flex-col items-center justify-center", scoreColor)}>
        <span className={cn("text-5xl font-bold", scoreGlow)}>{Math.round(displayScore)}</span>
        <span className="text-sm font-medium tracking-widest uppercase">TRUST</span>
      </div>
    </div>
  );
};

export default ScoreGauge;
