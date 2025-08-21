
import React, { memo } from 'react';
import { Handle, Position } from '@xyflow/react';

interface Tool {
  name: string;
  logo: string;
}

interface EcosystemNodeProps {
  data: {
    title: string;
    tools: Tool[];
  };
}

const EcosystemNode: React.FC<EcosystemNodeProps> = ({ data }) => {
  return (
    <div className="bg-card/98 backdrop-blur-sm rounded-xl shadow-lg border border-border/70 p-4 min-w-[300px] max-w-[320px] hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-3 h-3 !bg-primary !border-2 !border-card opacity-0"
      />
      <Handle
        type="target"
        position={Position.Top}
        className="w-3 h-3 !bg-primary !border-2 !border-card opacity-0"
      />
      
      <h3 className="text-sm font-bold text-card-foreground mb-4 text-center pb-2 border-b border-border/50">
        {data.title}
      </h3>
      
      <div className="grid grid-cols-3 gap-3">
        {data.tools.map((tool, index) => (
          <div
            key={index}
            className="flex flex-col items-center p-2 rounded-lg hover:bg-accent/80 transition-all duration-200 group cursor-pointer"
          >
            <div className="w-8 h-8 mb-2 flex items-center justify-center">
              <img
                src={tool.logo}
                alt={tool.name}
                className="w-7 h-7 object-contain group-hover:scale-110 transition-transform duration-200"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'w-7 h-7 bg-gradient-to-br from-primary to-primary/80 rounded-md flex items-center justify-center text-primary-foreground font-bold text-xs';
                  fallback.textContent = tool.name.charAt(0);
                  target.parentNode?.appendChild(fallback);
                }}
              />
            </div>
            <span className="text-xs font-medium text-muted-foreground text-center leading-tight group-hover:text-foreground transition-colors line-clamp-2">
              {tool.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default memo(EcosystemNode);
