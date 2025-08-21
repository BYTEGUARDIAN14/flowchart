
import React, { useEffect, useState } from 'react';
import { Code, Github, Monitor, Settings, Layers, Book } from 'lucide-react';
import ToolCard from './ToolCard';
import FlowConnection from './FlowConnection';
import MainWorkflow from './MainWorkflow';

const EcosystemFlowchart = () => {
  const [animationPhase, setAnimationPhase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setAnimationPhase((prev) => (prev + 1) % 4);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const designTools = [
    { name: 'Figma', description: 'UI/UX design and prototyping', icon: '🎨' },
    { name: 'Adobe XD', description: 'Wireframing & vector interface design', icon: '✏️' },
    { name: 'Penpot', description: 'Open-source design collaboration tool', icon: '🖌️' }
  ];

  const designSystem = [
    { name: 'Storybook CLI', description: 'Component development and documentation', icon: '📚' },
    { name: 'Git (GitHub)', description: 'Version control and collaboration', icon: <Github className="w-5 h-5" /> },
    { name: 'Docusaurus', description: 'Design system & developer documentation', icon: <Book className="w-5 h-5" /> },
    { name: 'Prettier CLI', description: 'Code formatting consistency', icon: '💎' }
  ];

  const webFrameworks = [
    { name: 'Flask', description: 'Backend RESTful API (Python)', icon: '🐍' },
    { name: 'React.js', description: 'Frontend framework', icon: '⚛️' },
    { name: 'Next.js', description: 'SSR for performance-optimized frontend', badge: 'Coming Soon', icon: '🔺' },
    { name: 'FastAPI', description: 'Async backend framework', badge: 'Coming Soon', icon: '⚡' },
    { name: 'Flask-SocketIO', description: 'WebSocket support for real-time communication', icon: '🔌' },
    { name: 'Jinja2', description: 'HTML templating for server-side rendering', icon: '📄' },
    { name: 'Gunicorn', description: 'WSGI server for Flask apps in production', icon: '🦄' },
    { name: 'Vite', description: 'Frontend build optimization', icon: '⚡' }
  ];

  const uiLibraries = [
    { name: 'ShadCN UI', description: 'Accessible modern React components', icon: '🎯' },
    { name: 'Tailwind CSS', description: 'Utility-first design system', icon: '🎨' },
    { name: 'Lucide React', description: 'Icon system with clean SVG design', icon: '🎭' },
    { name: 'Recharts', description: 'Data visualization for dashboards and metrics', icon: '📊' }
  ];

  const mobileFrameworks = [
    { name: 'React Native', description: 'Cross-platform mobile development', icon: '📱' },
    { name: 'Expo', description: 'Rapid prototyping and deployment', icon: '🚀' },
    { name: 'Flutter', description: 'Alternative mobile framework', badge: 'Coming Soon', icon: '🦋' },
    { name: 'Capacitor', description: 'Wrap web apps into native apps', badge: 'Coming Soon', icon: '⚡' }
  ];

  const codeSettings = [
    { name: 'Python 3.11', description: 'Core backend language', icon: '🐍' },
    { name: 'TypeScript', description: 'Typed JavaScript for scalable frontend', icon: '📘' },
    { name: 'Vite', description: 'Lightweight, fast frontend tooling', icon: '⚡' },
    { name: 'Tailwind CSS', description: 'Design consistency', icon: '🎨' },
    { name: 'Docker', description: 'Containerized development environment', icon: '🐳' }
  ];

  const getCodeOptions = [
    { name: 'GitHub Clone', description: 'git clone https://github.com/BYTEGUARDIAN14/ByteGuardXv4', icon: <Github className="w-5 h-5" /> },
    { name: 'VS Code Dev Container', description: 'Preconfigured Docker-based workspace', icon: <Code className="w-5 h-5" /> },
    { name: 'ZIP Export', description: 'One-click code download from GitHub', icon: '📦' },
    { name: 'Prebuilt Binary', description: 'Cross-platform compiled version', badge: 'Coming Soon', icon: '⚙️' },
    { name: 'PyPI Install', description: 'pip install byteguardx CLI module', icon: '📦' }
  ];

  const extendOptions = [
    { name: 'ByteGuardX CLI', description: 'Command-line interface for scanning and automation', icon: '💻' },
    { name: 'VS Code Extension', description: 'Live IDE-based security integration', icon: <Code className="w-5 h-5" /> },
    { name: 'Browser Extension', description: 'Inline GitHub/GitLab repo scanning', icon: '🌐' },
    { name: 'Pre-commit Hooks', description: 'Git automation integration', icon: '🪝' },
    { name: 'GitHub Actions', description: 'CI/CD scans on push or PR', icon: <Github className="w-5 h-5" /> },
    { name: 'Custom Plugin SDK', description: 'Extend with your own rules and logic', icon: '🔧' }
  ];

  return (
    <div className="relative min-h-screen p-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 via-purple-500 to-cyan-400 animate-pulse"></div>
      </div>

      {/* Header */}
      <div className="text-center mb-12 relative z-10">
        <div className="flex items-center justify-center mb-4">
          <img 
            src="/byteguardx-logo.png" 
            alt="ByteGuardX Logo" 
            className="w-20 h-20 mr-4"
          />
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            ByteGuardX Developer Ecosystem
          </h1>
        </div>
        <p className="text-gray-600 text-lg">Modern Security-First Development Pipeline</p>
      </div>

      {/* Main Grid Layout */}
      <div className="relative z-10 grid grid-cols-12 gap-6 max-w-7xl mx-auto">
        
        {/* Design Tools - Top Left */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <span className="text-2xl mr-2">🎨</span>
              DESIGN TOOLS
            </h3>
            <div className="space-y-3">
              {designTools.map((tool, index) => (
                <ToolCard key={tool.name} tool={tool} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* Web Frameworks - Top Center */}
        <div className="col-span-12 md:col-span-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <span className="text-2xl mr-2">🌐</span>
              WEB FRAMEWORKS
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {webFrameworks.map((framework, index) => (
                <ToolCard key={framework.name} tool={framework} delay={index * 50} />
              ))}
            </div>
          </div>
        </div>

        {/* Get Code - Top Right */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <span className="text-2xl mr-2">💾</span>
              GET CODE
            </h3>
            <div className="space-y-3">
              {getCodeOptions.map((option, index) => (
                <ToolCard key={option.name} tool={option} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* Main Workflow Pipeline */}
        <div className="col-span-12 my-8">
          <MainWorkflow animationPhase={animationPhase} />
        </div>

        {/* Design System - Left */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <Layers className="w-5 h-5 mr-2" />
              DESIGN SYSTEM
            </h3>
            <div className="space-y-3">
              {designSystem.map((tool, index) => (
                <ToolCard key={tool.name} tool={tool} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* UI Libraries - Center Left */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <span className="text-2xl mr-2">🎭</span>
              UI LIBRARIES
            </h3>
            <div className="space-y-3">
              {uiLibraries.map((lib, index) => (
                <ToolCard key={lib.name} tool={lib} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* Extend - Center Right */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <span className="text-2xl mr-2">🔧</span>
              EXTEND
            </h3>
            <div className="space-y-3">
              {extendOptions.map((option, index) => (
                <ToolCard key={option.name} tool={option} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* Code Settings - Right */}
        <div className="col-span-12 md:col-span-3">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <Settings className="w-5 h-5 mr-2" />
              CODE SETTINGS
            </h3>
            <div className="space-y-3">
              {codeSettings.map((setting, index) => (
                <ToolCard key={setting.name} tool={setting} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Frameworks - Bottom */}
        <div className="col-span-12 md:col-span-6 md:col-start-4">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20">
            <h3 className="text-lg font-semibold mb-4 text-gray-800 flex items-center">
              <span className="text-2xl mr-2">📱</span>
              MOBILE APP FRAMEWORKS
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {mobileFrameworks.map((framework, index) => (
                <ToolCard key={framework.name} tool={framework} delay={index * 100} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ByteGuardX Logo Watermark */}
      <div className="fixed bottom-4 right-4 opacity-10">
        <img 
          src="/byteguardx-logo.png" 
          alt="ByteGuardX Logo" 
          className="w-16 h-16"
        />
      </div>
    </div>
  );
};

export default EcosystemFlowchart;
