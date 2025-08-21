
import React, { useCallback } from 'react';
import {
  ReactFlow,
  addEdge,
  MiniMap,
  Controls,
  Background,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  Connection,
  MarkerType,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';

// Define custom node types
import EcosystemNode from './EcosystemNode';
import PipelineNode from './PipelineNode';

const nodeTypes = {
  ecosystem: EcosystemNode,
  pipeline: PipelineNode,
};

const initialNodes: Node[] = [
  // CENTRAL PIPELINE FLOW - Main Development Workflow (300px spacing for better breathing room)
  {
    id: 'design',
    type: 'pipeline',
    position: { x: 300, y: 500 },
    data: { 
      label: 'Design', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg',
      isCenter: false 
    },
  },
  {
    id: 'frontend',
    type: 'pipeline',
    position: { x: 650, y: 500 },
    data: { 
      label: 'Frontend', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
      isCenter: true 
    },
  },
  {
    id: 'backend',
    type: 'pipeline',
    position: { x: 1000, y: 500 },
    data: { 
      label: 'Backend API', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg',
      isCenter: false 
    },
  },
  {
    id: 'security',
    type: 'pipeline',
    position: { x: 1350, y: 500 },
    data: { 
      label: 'Security Engine', 
      logo: '/byteguardx-logo.png',
      isCenter: true 
    },
  },
  {
    id: 'testing',
    type: 'pipeline',
    position: { x: 1700, y: 500 },
    data: { 
      label: 'Testing & CI/CD', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg',
      isCenter: false 
    },
  },
  {
    id: 'deployment',
    type: 'pipeline',
    position: { x: 2050, y: 500 },
    data: { 
      label: 'Deployment', 
      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
      isCenter: false 
    },
  },
  {
    id: 'monitoring',
    type: 'pipeline',
    position: { x: 2400, y: 500 },
    data: { 
      label: 'Monitoring', 
      logo: 'https://grafana.com/static/img/logos/grafana_logo_transparent_200x75.png',
      isCenter: false 
    },
  },

  // TOP ROW - Design & Frontend Support (280px above pipeline)
  {
    id: 'design-tools',
    type: 'ecosystem',
    position: { x: 150, y: 180 },
    data: {
      title: 'Design Tools',
      tools: [
        { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
        { name: 'Adobe XD', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg' },
        { name: 'Penpot', logo: 'https://penpot.app/images/logos/penpot-logo.svg' },
      ]
    },
  },
  {
    id: 'design-system',
    type: 'ecosystem',
    position: { x: 450, y: 180 },
    data: {
      title: 'Design System',
      tools: [
        { name: 'Storybook', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg' },
        { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'Docusaurus', logo: 'https://docusaurus.io/img/docusaurus.svg' },
        { name: 'Prettier', logo: 'https://prettier.io/icon.png' },
      ]
    },
  },
  {
    id: 'frontend-frameworks',
    type: 'ecosystem',
    position: { x: 750, y: 180 },
    data: {
      title: 'Frontend Stack',
      tools: [
        { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
        { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg' },
        { name: 'Vite', logo: 'https://vitejs.dev/logo.svg' },
        { name: 'Zustand', logo: 'https://raw.githubusercontent.com/pmndrs/zustand/main/docs/bear.jpg' },
        { name: 'Framer Motion', logo: 'https://www.framer.com/images/favicons/favicon-32x32.png' },
      ]
    },
  },
  {
    id: 'ui-libraries',
    type: 'ecosystem',
    position: { x: 1050, y: 180 },
    data: {
      title: 'UI Libraries',
      tools: [
        { name: 'ShadCN UI', logo: 'https://ui.shadcn.com/favicon.ico' },
        { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' },
        { name: 'Lucide React', logo: 'https://lucide.dev/logo.dark.svg' },
        { name: 'Recharts', logo: 'https://recharts.org/favicon.ico' },
      ]
    },
  },
  {
    id: 'backend-frameworks',
    type: 'ecosystem',
    position: { x: 1350, y: 180 },
    data: {
      title: 'Backend Stack',
      tools: [
        { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg' },
        { name: 'Python 3.11', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'SQLAlchemy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlalchemy/sqlalchemy-original.svg' },
        { name: 'Flask-SocketIO', logo: 'https://flask-socketio.readthedocs.io/en/latest/_static/flask-socketio.png' },
        { name: 'Jinja2', logo: 'https://jinja.palletsprojects.com/en/3.1.x/_static/jinja-logo.png' },
        { name: 'Gunicorn', logo: 'https://gunicorn.org/images/logo.jpg' },
      ]
    },
  },
  {
    id: 'security-frameworks',
    type: 'ecosystem',
    position: { x: 1650, y: 180 },
    data: {
      title: 'Security Framework',
      tools: [
        { name: 'ByteGuardX Core', logo: '/byteguardx-logo.png' },
        { name: 'Flask-Limiter', logo: 'https://flask-limiter.readthedocs.io/en/stable/_static/flask-limiter-logo.png' },
        { name: 'JWT', logo: 'https://jwt.io/img/pic_logo.svg' },
        { name: 'PyOTP', logo: 'https://pyotp.readthedocs.io/en/latest/_static/pyotp.png' },
        { name: 'Bcrypt', logo: 'https://bcrypt-generator.com/images/bcrypt-logo.png' },
        { name: 'CSRF Protection', logo: 'https://owasp.org/assets/images/logo.png' },
      ]
    },
  },
  {
    id: 'devops-tools',
    type: 'ecosystem',
    position: { x: 1950, y: 180 },
    data: {
      title: 'DevOps & Testing',
      tools: [
        { name: 'Pytest', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg' },
        { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'GitHub Actions', logo: 'https://github.githubassets.com/images/modules/site/icons/actions.svg' },
        { name: 'E2E Testing', logo: 'https://playwright.dev/img/playwright-logo.svg' },
      ]
    },
  },
  {
    id: 'monitoring-tools',
    type: 'ecosystem',
    position: { x: 2250, y: 180 },
    data: {
      title: 'Monitoring & Analytics',
      tools: [
        { name: 'Grafana', logo: 'https://grafana.com/static/img/logos/grafana_logo.svg' },
        { name: 'Prometheus', logo: 'https://prometheus.io/assets/prometheus_logo_grey.svg' },
        { name: 'Sentry', logo: 'https://sentry-brand.storage.googleapis.com/sentry-logo-black.png' },
        { name: 'Audit Logging', logo: '/byteguardx-logo.png' },
      ]
    },
  },

  // BOTTOM ROW - Implementation & Extension Support (280px below pipeline)
  {
    id: 'development-setup',
    type: 'ecosystem',
    position: { x: 300, y: 820 },
    data: {
      title: 'Development Setup',
      tools: [
        { name: 'VS Code', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { name: 'GitHub Clone', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
        { name: 'Dev Container', logo: 'https://code.visualstudio.com/assets/images/code-stable.png' },
        { name: 'ZIP Export', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/filezilla/filezilla-plain.svg' },
      ]
    },
  },
  {
    id: 'runtime-environment',
    type: 'ecosystem',
    position: { x: 650, y: 820 },
    data: {
      title: 'Runtime Environment',
      tools: [
        { name: 'Python 3.11', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
        { name: 'Node.js', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
        { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg' },
        { name: 'Vite', logo: 'https://vitejs.dev/logo.svg' },
      ]
    },
  },
  {
    id: 'databases',
    type: 'ecosystem',
    position: { x: 1000, y: 820 },
    data: {
      title: 'Databases & Storage',
      tools: [
        { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
        { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg' },
        { name: 'Redis Cache', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
      ]
    },
  },
  {
    id: 'ml-data-processing',
    type: 'ecosystem',
    position: { x: 1350, y: 820 },
    data: {
      title: 'ML & Data Processing',
      tools: [
        { name: 'NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg' },
        { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg' },
        { name: 'Scikit-learn', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg' },
        { name: 'Custom ML', logo: '/byteguardx-logo.png' },
      ]
    },
  },
  {
    id: 'byteguardx-extensions',
    type: 'ecosystem',
    position: { x: 1700, y: 820 },
    data: {
      title: 'ByteGuardX Extensions',
      tools: [
        { name: 'ByteGuardX CLI', logo: '/byteguardx-logo.png' },
        { name: 'VS Code Extension', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg' },
        { name: 'Browser Extension', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg' },
        { name: 'Pre-commit Hooks', logo: 'https://pre-commit.com/logo.svg' },
        { name: 'Custom Plugin SDK', logo: '/byteguardx-logo.png' },
      ]
    },
  },
  {
    id: 'deployment-platforms',
    type: 'ecosystem',
    position: { x: 2050, y: 820 },
    data: {
      title: 'Deployment Platforms',
      tools: [
        { name: 'Docker Hub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
        { name: 'AWS ECR', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg' },
        { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg' },
        { name: 'Linux Servers', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
      ]
    },
  },
  {
    id: 'reporting-export',
    type: 'ecosystem',
    position: { x: 2400, y: 820 },
    data: {
      title: 'Reporting & Export',
      tools: [
        { name: 'PDF Reports', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg' },
        { name: 'HTML Reports', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
        { name: 'JSON Export', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/json/json-original.svg' },
        { name: 'CSV Export', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/38/CsvDelimited001.svg' },
      ]
    },
  },
];

const initialEdges: Edge[] = [
  // Main pipeline connections (horizontal flow) - Updated for new Security Engine node
  { 
    id: 'e1', 
    source: 'design', 
    target: 'frontend', 
    type: 'smoothstep', 
    animated: true,
    style: { 
      strokeWidth: 5, 
      stroke: 'hsl(222.2 47.4% 11.2%)',
    },
    markerEnd: { 
      type: MarkerType.ArrowClosed, 
      color: 'hsl(222.2 47.4% 11.2%)'
    }
  },
  { 
    id: 'e2', 
    source: 'frontend', 
    target: 'backend', 
    type: 'smoothstep', 
    animated: true,
    style: { 
      strokeWidth: 5, 
      stroke: 'hsl(222.2 47.4% 11.2%)',
    },
    markerEnd: { 
      type: MarkerType.ArrowClosed, 
      color: 'hsl(222.2 47.4% 11.2%)'
    }
  },
  { 
    id: 'e3', 
    source: 'backend', 
    target: 'security', 
    type: 'smoothstep', 
    animated: true,
    style: { 
      strokeWidth: 5, 
      stroke: 'hsl(222.2 47.4% 11.2%)',
    },
    markerEnd: { 
      type: MarkerType.ArrowClosed, 
      color: 'hsl(222.2 47.4% 11.2%)'
    }
  },
  { 
    id: 'e4', 
    source: 'security', 
    target: 'testing', 
    type: 'smoothstep', 
    animated: true,
    style: { 
      strokeWidth: 5, 
      stroke: 'hsl(222.2 47.4% 11.2%)',
    },
    markerEnd: { 
      type: MarkerType.ArrowClosed, 
      color: 'hsl(222.2 47.4% 11.2%)'
    }
  },
  { 
    id: 'e5', 
    source: 'testing', 
    target: 'deployment', 
    type: 'smoothstep', 
    animated: true,
    style: { 
      strokeWidth: 5, 
      stroke: 'hsl(222.2 47.4% 11.2%)',
    },
    markerEnd: { 
      type: MarkerType.ArrowClosed, 
      color: 'hsl(222.2 47.4% 11.2%)'
    }
  },
  { 
    id: 'e6', 
    source: 'deployment', 
    target: 'monitoring', 
    type: 'smoothstep', 
    animated: true,
    style: { 
      strokeWidth: 5, 
      stroke: 'hsl(222.2 47.4% 11.2%)',
    },
    markerEnd: { 
      type: MarkerType.ArrowClosed, 
      color: 'hsl(222.2 47.4% 11.2%)'
    }
  },

  // Top row connections to pipeline nodes
  { 
    id: 'e7', 
    source: 'design-tools', 
    target: 'design', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e8', 
    source: 'design-system', 
    target: 'design', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e9', 
    source: 'frontend-frameworks', 
    target: 'frontend', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e10', 
    source: 'ui-libraries', 
    target: 'frontend', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e11', 
    source: 'backend-frameworks', 
    target: 'backend', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e12', 
    source: 'security-frameworks', 
    target: 'security', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e13', 
    source: 'devops-tools', 
    target: 'testing', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e14', 
    source: 'monitoring-tools', 
    target: 'monitoring', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },

  // Bottom row connections to pipeline nodes
  { 
    id: 'e15', 
    source: 'development-setup', 
    target: 'design', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e16', 
    source: 'runtime-environment', 
    target: 'frontend', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e17', 
    source: 'databases', 
    target: 'backend', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e18', 
    source: 'ml-data-processing', 
    target: 'security', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e19', 
    source: 'byteguardx-extensions', 
    target: 'testing', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e20', 
    source: 'deployment-platforms', 
    target: 'deployment', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
  { 
    id: 'e21', 
    source: 'reporting-export', 
    target: 'monitoring', 
    type: 'straight', 
    style: { 
      stroke: 'hsl(var(--muted-foreground))', 
      strokeWidth: 2,
      strokeDasharray: '6,3'
    } 
  },
];

const DeveloperEcosystemFlow = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  const onConnect = useCallback(
    (params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  );

  return (
    <div className="w-full h-screen bg-gradient-to-br from-background via-background to-muted/30">
      <div className="absolute top-6 left-6 z-10">
        <div className="flex items-center space-x-4 bg-card/95 backdrop-blur-sm rounded-xl px-6 py-4 shadow-lg border border-border/50">
          <img 
            src="/byteguardx-logo.png" 
            alt="ByteGuardX Logo" 
            className="w-12 h-12"
          />
          <div>
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent">
              ByteGuardX Developer Ecosystem
            </h1>
            <p className="text-sm text-muted-foreground">Comprehensive Security-First Development Platform</p>
          </div>
        </div>
      </div>

      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        minZoom={0.3}
        maxZoom={1.2}
        defaultViewport={{ x: -400, y: -100, zoom: 0.4 }}
        className="bg-transparent"
        nodesDraggable={false}
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background 
          color="hsl(var(--border))" 
          size={1}
          variant={BackgroundVariant.Dots}
          className="opacity-30"
        />
        <Controls 
          className="!bg-card/95 !border-border !shadow-lg !rounded-lg"
          showZoom={true}
          showFitView={true}
          showInteractive={false}
        />
        <MiniMap 
          nodeColor="hsl(var(--primary))"
          maskColor="hsl(var(--background) / 0.9)"
          className="!bg-card/95 !border-border !shadow-lg !rounded-lg"
          pannable={true}
          zoomable={true}
        />
      </ReactFlow>
    </div>
  );
};

export default DeveloperEcosystemFlow;
