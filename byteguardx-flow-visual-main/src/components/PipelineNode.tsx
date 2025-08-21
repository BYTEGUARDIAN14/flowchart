
import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';

interface PipelineNodeProps {
  data: {
    label: string;
    icon?: string;
    logo?: string;
    isCenter?: boolean;
  };
}

const PipelineNode: React.FC<PipelineNodeProps> = ({ data }) => {
  const { label, icon, logo, isCenter } = data;
  
  const centerClass = isCenter 
    ? "bg-gradient-to-br from-primary to-primary/90 text-primary-foreground shadow-xl border-primary/50 animate-glow" 
    : "bg-card/98 backdrop-blur-sm text-card-foreground border-border hover:border-primary/50 hover:shadow-lg";

  return (
    <div 
      className={`rounded-xl shadow-lg border-2 p-6 min-w-[140px] min-h-[120px] transition-all duration-300 hover:-translate-y-1 ${centerClass}`}
    >
      <Handle
        type="target"
        position={Position.Left}
        className="w-4 h-4 !bg-primary !border-2 !border-card opacity-0"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-4 h-4 !bg-primary !border-2 !border-card opacity-0"
      />
      <Handle
        type="target"
        position={Position.Top}
        className="w-4 h-4 !bg-primary !border-2 !border-card opacity-0"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-4 h-4 !bg-primary !border-2 !border-card opacity-0"
      />
      
      <div className="flex flex-col items-center text-center justify-center h-full">
        <div className="w-12 h-12 mb-3 flex items-center justify-center">
          {logo ? (
            <img
              src={logo}
              alt={label}
              className="w-10 h-10 object-contain"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
                const fallback = document.createElement('div');
                fallback.className = isCenter 
                  ? 'w-10 h-10 bg-primary-foreground/20 rounded-lg flex items-center justify-center text-primary-foreground font-bold text-sm'
                  : 'w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center text-primary font-bold text-sm';
                fallback.textContent = label.charAt(0);
                target.parentNode?.appendChild(fallback);
              }}
            />
          ) : (
            <span className="text-3xl">
              {icon}
            </span>
          )}
        </div>
        <h4 className={`font-semibold text-sm leading-tight ${
          isCenter ? 'text-primary-foreground' : 'text-card-foreground'
        }`}>
          {label}
        </h4>
      </div>
    </div>
  );
};

export default memo(PipelineNode);
