
import React from 'react';

interface MainWorkflowProps {
  animationPhase: number;
}

const MainWorkflow: React.FC<MainWorkflowProps> = ({ animationPhase }) => {
  const workflowSteps = [
    { name: 'Design', icon: '🎨', description: 'UI/UX Planning' },
    { name: 'Frontend Code', icon: '', description: 'React Development', isLogo: true },
    { name: 'Backend API', icon: '🔧', description: 'Flask & Security' },
    { name: 'ML Integration', icon: '🤖', description: 'AI-Powered Analysis' },
    { name: 'Testing & CI/CD', icon: '', description: 'Automated Pipeline', isLogo: true },
    { name: 'Deployment', icon: '🚀', description: 'Production Ready' },
    { name: 'Monitoring', icon: '📊', description: 'Performance Tracking' }
  ];

  return (
    <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
      <h3 className="text-2xl font-bold text-center mb-8 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        ByteGuardX Development Pipeline
      </h3>
      
      <div className="flex items-center justify-between space-x-4 overflow-x-auto">
        {workflowSteps.map((step, index) => (
          <React.Fragment key={step.name}>
            <div 
              className={`flex-shrink-0 text-center transition-all duration-1000 ${
                animationPhase === index ? 'scale-110 transform' : ''
              }`}
            >
              <div 
                className={`w-20 h-20 mx-auto mb-3 rounded-2xl flex items-center justify-center transition-all duration-500 ${
                  animationPhase === index 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg' 
                    : 'bg-white/80 shadow-md hover:shadow-lg'
                }`}
              >
                {step.isLogo ? (
                  <img 
                    src="/byteguardx-logo.png" 
                    alt="ByteGuardX Logo" 
                    className="w-12 h-12"
                  />
                ) : (
                  <span className={`text-2xl ${animationPhase === index ? 'filter brightness-0 invert' : ''}`}>
                    {step.icon}
                  </span>
                )}
              </div>
              <h4 className={`font-semibold text-sm ${
                animationPhase === index ? 'text-blue-600' : 'text-gray-800'
              }`}>
                {step.name}
              </h4>
              <p className="text-xs text-gray-500 mt-1">{step.description}</p>
            </div>
            
            {index < workflowSteps.length - 1 && (
              <div className="flex-shrink-0">
                <div 
                  className={`w-8 h-0.5 transition-all duration-500 ${
                    animationPhase >= index 
                      ? 'bg-gradient-to-r from-blue-500 to-purple-500' 
                      : 'bg-gray-300'
                  }`}
                >
                  <div 
                    className={`w-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-1000 ${
                      animationPhase >= index ? 'w-full' : 'w-0'
                    }`}
                  ></div>
                </div>
                <div className="text-center mt-1">
                  <span className={`text-xs transition-colors duration-500 ${
                    animationPhase >= index ? 'text-blue-500' : 'text-gray-400'
                  }`}>
                    →
                  </span>
                </div>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
      
      {/* Progress Bar */}
      <div className="mt-8">
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
            style={{ width: `${((animationPhase + 1) / workflowSteps.length) * 100}%` }}
          ></div>
        </div>
        <p className="text-center text-sm text-gray-600 mt-2">
          Pipeline Progress: {Math.round(((animationPhase + 1) / workflowSteps.length) * 100)}%
        </p>
      </div>
    </div>
  );
};

export default MainWorkflow;
