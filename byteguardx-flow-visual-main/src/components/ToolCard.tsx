
import React from 'react';

interface Tool {
  name: string;
  description: string;
  icon: string | React.ReactNode;
  badge?: string;
}

interface ToolCardProps {
  tool: Tool;
  delay?: number;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, delay = 0 }) => {
  return (
    <div 
      className="group relative bg-gradient-to-r from-white to-gray-50 p-3 rounded-lg border border-gray-200 hover:border-blue-300 transition-all duration-300 hover:shadow-md animate-fade-in cursor-pointer"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-shrink-0 text-lg">
          {typeof tool.icon === 'string' ? tool.icon : tool.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2">
            <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
              {tool.name}
            </h4>
            {tool.badge && (
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {tool.badge}
              </span>
            )}
          </div>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {tool.description}
          </p>
        </div>
      </div>
      
      {/* Hover Effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );
};

export default ToolCard;
