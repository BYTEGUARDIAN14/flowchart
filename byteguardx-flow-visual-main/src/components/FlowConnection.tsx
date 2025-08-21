
import React from 'react';

interface FlowConnectionProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  animated?: boolean;
  color?: string;
}

const FlowConnection: React.FC<FlowConnectionProps> = ({ 
  from, 
  to, 
  animated = false, 
  color = 'stroke-blue-400' 
}) => {
  const midX = (from.x + to.x) / 2;
  const midY = (from.y + to.y) / 2;
  
  const pathData = `M ${from.x} ${from.y} Q ${midX} ${from.y} ${midX} ${midY} T ${to.x} ${to.y}`;

  return (
    <svg 
      className="absolute inset-0 pointer-events-none z-0" 
      style={{ width: '100%', height: '100%' }}
    >
      <defs>
        <linearGradient id="connectionGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.3" />
          <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.3" />
        </linearGradient>
        
        {animated && (
          <circle id="movingDot" r="3" fill="#3B82F6">
            <animateMotion dur="3s" repeatCount="indefinite" path={pathData} />
          </circle>
        )}
      </defs>
      
      <path
        d={pathData}
        fill="none"
        stroke="url(#connectionGradient)"
        strokeWidth="2"
        strokeDasharray={animated ? "5,5" : "none"}
        className={animated ? "animate-pulse" : ""}
      />
      
      {animated && <use href="#movingDot" />}
      
      {/* Arrow at the end */}
      <polygon
        points={`${to.x-5},${to.y-5} ${to.x+5},${to.y} ${to.x-5},${to.y+5}`}
        fill="#3B82F6"
        className={animated ? "animate-pulse" : ""}
      />
    </svg>
  );
};

export default FlowConnection;
