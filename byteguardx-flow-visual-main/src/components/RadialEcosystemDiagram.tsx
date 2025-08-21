import React, { useRef, useEffect, useState } from 'react';

// Data for categories and tools (simplified for initial structure)
const categories = [
  {
    title: 'Design & Documentation',
    tools: [
      { name: 'Figma', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg', link: 'https://www.figma.com/' },
      { name: 'Adobe XD', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/xd/xd-plain.svg', link: 'https://www.adobe.com/products/xd.html' },
      { name: 'Penpot', logo: 'https://penpot.app/images/logos/penpot-logo.svg', link: 'https://penpot.app/' },
      { name: 'Storybook', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/storybook/storybook-original.svg', link: 'https://storybook.js.org/' },
      { name: 'GitHub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg', link: 'https://github.com/' },
      { name: 'Docusaurus', logo: 'https://docusaurus.io/img/docusaurus.svg', link: 'https://docusaurus.io/' },
      { name: 'Prettier', logo: 'https://prettier.io/icon.png', link: 'https://prettier.io/' },
    ],
  },
  {
    title: 'Frontend Stack',
    tools: [
      { name: 'React', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', link: 'https://react.dev/' },
      { name: 'Vite', logo: 'https://vitejs.dev/logo.svg', link: 'https://vitejs.dev/' },
      { name: 'TypeScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg', link: 'https://www.typescriptlang.org/' },
      { name: 'Tailwind CSS', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-plain.svg', link: 'https://tailwindcss.com/' },
      { name: 'Zustand', logo: 'https://raw.githubusercontent.com/pmndrs/zustand/main/docs/bear.jpg', link: 'https://zustand-demo.pmnd.rs/' },
      { name: 'Framer Motion', logo: 'https://www.framer.com/images/favicons/favicon-32x32.png', link: 'https://www.framer.com/motion/' },
      { name: 'ShadCN/UI', logo: 'https://ui.shadcn.com/favicon.ico', link: 'https://ui.shadcn.com/' },
      { name: 'Lucide Icons', logo: 'https://lucide.dev/logo.dark.svg', link: 'https://lucide.dev/' },
      { name: 'Recharts', logo: 'https://recharts.org/favicon.ico', link: 'https://recharts.org/' },
    ],
  },
  {
    title: 'Backend Stack',
    tools: [
      { name: 'Flask', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flask/flask-original.svg', link: 'https://flask.palletsprojects.com/' },
      { name: 'Python 3.11', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', link: 'https://www.python.org/' },
      { name: 'SQLAlchemy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlalchemy/sqlalchemy-original.svg', link: 'https://www.sqlalchemy.org/' },
      { name: 'Jinja2', logo: 'https://jinja.palletsprojects.com/en/3.1.x/_static/jinja-logo.png', link: 'https://jinja.palletsprojects.com/' },
      { name: 'Gunicorn', logo: 'https://gunicorn.org/images/logo.jpg', link: 'https://gunicorn.org/' },
      { name: 'Flask-SocketIO', logo: 'https://flask-socketio.readthedocs.io/en/latest/_static/flask-socketio.png', link: 'https://flask-socketio.readthedocs.io/' },
    ],
  },
  {
    title: 'Security Framework (Core)',
    tools: [
      { name: 'ByteGuardX Core', logo: '/byteguardx-logo.png', link: '#' },
      { name: 'JWT', logo: 'https://jwt.io/img/pic_logo.svg', link: 'https://jwt.io/' },
      { name: 'CSRF Protection', logo: 'https://owasp.org/assets/images/logo.png', link: 'https://owasp.org/www-community/attacks/csrf' },
      { name: 'Flask-Limiter', logo: 'https://flask-limiter.readthedocs.io/en/stable/_static/flask-limiter-logo.png', link: 'https://flask-limiter.readthedocs.io/' },
      { name: 'PyOTP', logo: 'https://pyotp.readthedocs.io/en/latest/_static/pyotp.png', link: 'https://pyotp.readthedocs.io/' },
      { name: 'Bcrypt', logo: 'https://bcrypt-generator.com/images/bcrypt-logo.png', link: 'https://pypi.org/project/bcrypt/' },
    ],
  },
  {
    title: 'Databases & Storage',
    tools: [
      { name: 'PostgreSQL', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', link: 'https://www.postgresql.org/' },
      { name: 'SQLite', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/sqlite/sqlite-original.svg', link: 'https://www.sqlite.org/' },
      { name: 'Redis', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg', link: 'https://redis.io/' },
    ],
  },
  {
    title: 'ML & Data Processing',
    tools: [
      { name: 'NumPy', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/numpy/numpy-original.svg', link: 'https://numpy.org/' },
      { name: 'Pandas', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', link: 'https://pandas.pydata.org/' },
      { name: 'Scikit-learn', logo: 'https://upload.wikimedia.org/wikipedia/commons/0/05/Scikit_learn_logo_small.svg', link: 'https://scikit-learn.org/' },
      { name: 'Custom ML', logo: '/byteguardx-logo.png', link: '#' },
    ],
  },
  {
    title: 'DevOps & Testing',
    tools: [
      { name: 'Pytest', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg', link: 'https://docs.pytest.org/' },
      { name: 'Docker', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', link: 'https://www.docker.com/' },
      { name: 'GitHub Actions', logo: 'https://github.githubassets.com/images/modules/site/icons/actions.svg', link: 'https://github.com/features/actions' },
      { name: 'End-to-End Testing', logo: 'https://playwright.dev/img/playwright-logo.svg', link: 'https://playwright.dev/' },
    ],
  },
  {
    title: 'Deployment Platforms',
    tools: [
      { name: 'Docker Hub', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', link: 'https://hub.docker.com/' },
      { name: 'AWS ECR', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original.svg', link: 'https://aws.amazon.com/ecr/' },
      { name: 'Kubernetes', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', link: 'https://kubernetes.io/' },
      { name: 'Linux Servers', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg', link: 'https://www.linux.org/' },
    ],
  },
  {
    title: 'Monitoring & Analytics',
    tools: [
      { name: 'Grafana', logo: 'https://grafana.com/static/img/logos/grafana_logo.svg', link: 'https://grafana.com/' },
      { name: 'Prometheus', logo: 'https://prometheus.io/assets/prometheus_logo_grey.svg', link: 'https://prometheus.io/' },
      { name: 'Sentry', logo: 'https://sentry-brand.storage.googleapis.com/sentry-logo-black.png', link: 'https://sentry.io/' },
      { name: 'Audit Logging', logo: '/byteguardx-logo.png', link: '#' },
    ],
  },
  {
    title: 'Reporting & Export',
    tools: [
      { name: 'PDF', logo: 'https://upload.wikimedia.org/wikipedia/commons/8/87/PDF_file_icon.svg', link: '#' },
      { name: 'HTML', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg', link: '#' },
      { name: 'CSV', logo: 'https://upload.wikimedia.org/wikipedia/commons/3/38/CsvDelimited001.svg', link: '#' },
    ],
  },
  {
    title: 'ByteGuardX Extensions',
    tools: [
      { name: 'ByteGuardX CLI', logo: '/byteguardx-logo.png', link: '#' },
      { name: 'VS Code Extension', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg', link: '#' },
      { name: 'Browser Extension', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/chrome/chrome-original.svg', link: '#' },
      { name: 'Custom Plugin SDK', logo: '/byteguardx-logo.png', link: '#' },
      { name: 'Pre-commit Hooks', logo: 'https://pre-commit.com/logo.svg', link: 'https://pre-commit.com/' },
    ],
  },
];

const center = { x: 0, y: 0 };
const radius = 320; // px, distance from center to category

// Helper to get center of a category card
const getCategoryPosition = (i, total, r) => {
  const angle = i * (2 * Math.PI) / total - Math.PI / 2;
  return {
    x: Math.cos(angle) * r,
    y: Math.sin(angle) * r,
  };
};

const RadialEcosystemDiagram: React.FC = () => {
  // Zoom/pan state
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [drag, setDrag] = useState<{ x: number; y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Responsive: adjust radius and centerPx based on screen size
  const [dimensions, setDimensions] = useState({ size: 900, centerPx: 450, radius: 320 });
  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const size = Math.min(w, h, 900) - 24;
      setDimensions({
        size: size < 400 ? 340 : size,
        centerPx: (size < 400 ? 340 : size) / 2,
        radius: Math.max(120, (size < 400 ? 340 : size) / 2 - 80),
      });
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  // Mouse/touch pan handlers
  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!drag) return;
      const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
      setOffset(prev => ({
        x: prev.x + (clientX - drag.x),
        y: prev.y + (clientY - drag.y),
      }));
      setDrag({ x: clientX, y: clientY });
    };
    const onUp = () => setDrag(null);
    if (drag) {
      window.addEventListener('mousemove', onMove);
      window.addEventListener('mouseup', onUp);
      window.addEventListener('touchmove', onMove);
      window.addEventListener('touchend', onUp);
    }
    return () => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseup', onUp);
      window.removeEventListener('touchmove', onMove);
      window.removeEventListener('touchend', onUp);
    };
  }, [drag]);

  // Wheel zoom
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      setZoom(z => Math.max(0.5, Math.min(2.2, z - e.deltaY * 0.001)));
    };
    el.addEventListener('wheel', onWheel, { passive: false });
    return () => el.removeEventListener('wheel', onWheel);
  }, []);

  // Keyboard navigation: focus trap and Enter to open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Tab') {
        // Focus trap: cycle through all .radial-tool-link
        const links = Array.from(document.querySelectorAll('.radial-tool-link')) as HTMLElement[];
        if (!links.length) return;
        const active = document.activeElement;
        const idx = links.indexOf(active as HTMLElement);
        if (e.shiftKey) {
          if (idx === 0 || active === document.body) {
            e.preventDefault();
            links[links.length - 1].focus();
          }
        } else {
          if (idx === links.length - 1) {
            e.preventDefault();
            links[0].focus();
          }
        }
      } else if (e.key === 'Enter') {
        const active = document.activeElement as HTMLElement;
        if (active && active.classList.contains('radial-tool-link')) {
          active.click();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // SVG arrow points
  const { size, centerPx, radius: r } = dimensions;
  const logoRadius = 100; // px, for arrow start offset
  const cardRadius = 120; // px, for arrow end offset

  return (
    <div
      ref={containerRef}
      className="relative w-full h-full max-w-full max-h-full flex items-center justify-center touch-none select-none overflow-x-auto"
      style={{ minHeight: size, minWidth: size }}
      style={{
        overflow: 'visible',
        cursor: drag ? 'grabbing' : 'grab',
      }}
      onMouseDown={e => setDrag({ x: e.clientX, y: e.clientY })}
      onTouchStart={e => setDrag({ x: e.touches[0].clientX, y: e.touches[0].clientY })}
      tabIndex={0}
      aria-label="ByteGuardX Developer Ecosystem Diagram"
    >
      <div
        className="absolute left-1/2 top-1/2"
        style={{
          transform: `translate(-50%, -50%) scale(${zoom}) translate(${offset.x / zoom}px, ${offset.y / zoom}px)`,
          transition: drag ? 'none' : 'transform 0.3s cubic-bezier(0.4,0,0.2,1)',
          width: size,
          height: size,
        }}
      >
        {/* SVG arrows */}
        <svg width={size} height={size} className="absolute left-0 top-0 pointer-events-none z-10">
          {categories.map((cat, i) => {
            const angle = i * (2 * Math.PI) / categories.length - Math.PI / 2;
            const start = {
              x: centerPx + Math.cos(angle) * logoRadius,
              y: centerPx + Math.sin(angle) * logoRadius,
            };
            const end = {
              x: centerPx + Math.cos(angle) * (r - cardRadius),
              y: centerPx + Math.sin(angle) * (r - cardRadius),
            };
            return (
              <g key={cat.title}>
                <defs>
                  <marker id={`arrowhead-${i}`} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto" markerUnits="strokeWidth">
                    <polygon points="0,0 8,4 0,8" fill="#00ffff" />
                  </marker>
                </defs>
                <line
                  x1={start.x}
                  y1={start.y}
                  x2={end.x}
                  y2={end.y}
                  stroke="#00ffff"
                  strokeWidth={3}
                  markerEnd={`url(#arrowhead-${i})`}
                  style={{ filter: 'drop-shadow(0 0 6px #00ffff88)' }}
                  className="animate-pulse"
                />
              </g>
            );
          })}
        </svg>
        {/* Center ByteGuardX logo */}
        <div
          className="absolute left-1/2 top-1/2 z-30"
          style={{ transform: 'translate(-50%, -50%)' }}
        >
          <div className="rounded-full border-[3px] border-white/15 bg-white/5 shadow-[0_0_60px_10px_rgba(0,255,255,0.15)] p-6 flex items-center justify-center"
            style={{ boxShadow: '0 0 60px 10px rgba(0,255,255,0.15)' }}
          >
            <img
              src="/byteguardx-logo.png"
              alt="ByteGuardX Core"
              className="w-32 h-32 md:w-40 md:h-40 object-contain"
              style={{ filter: 'drop-shadow(0 0 24px #00ffff88)' }}
            />
          </div>
        </div>
        {/* Radial categories */}
        {categories.map((cat, i) => {
          const { x, y } = getCategoryPosition(i, categories.length, r);
          return (
            <div
              key={cat.title}
              className="absolute z-20"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <div className="bg-white/10 border border-white/15 rounded-2xl shadow-lg backdrop-blur-0 p-4 md:p-6 min-w-[140px] md:min-w-[220px] max-w-[90vw] md:max-w-[260px] flex flex-col items-center"
                style={{ boxShadow: '0 2px 24px 0 #00ffff22' }}
              >
                <h3 className="text-base md:text-lg font-bold text-white mb-3 md:mb-4 text-center tracking-wide drop-shadow-[0_1px_2px_rgba(0,255,255,0.15)]">
                  {cat.title}
                </h3>
                <div className="grid grid-cols-3 gap-2 md:gap-3">
                  {cat.tools.map(tool => (
                    <a
                      key={tool.name}
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="radial-tool-link flex flex-col items-center p-1 md:p-2 rounded-lg transition-all duration-200 group cursor-pointer hover:scale-110 hover:shadow-[0_0_12px_2px_#00ffff88] focus:outline-none focus:ring-2 focus:ring-cyan-400"
                      style={{ border: '1.5px solid rgba(0,255,255,0.15)', background: 'rgba(255,255,255,0.04)' }}
                      tabIndex={0}
                      aria-label={tool.name + ' documentation'}
                    >
                      <div className="w-7 h-7 md:w-9 md:h-9 mb-1 flex items-center justify-center">
                        <img
                          src={tool.logo}
                          alt={tool.name}
                          className="w-6 h-6 md:w-8 md:h-8 object-contain group-hover:drop-shadow-[0_0_8px_#00ffff]"
                          style={{ filter: 'drop-shadow(0 0 4px #00ffff44)' }}
                        />
                      </div>
                      <span className="text-[10px] md:text-xs font-medium text-cyan-200 text-center leading-tight group-hover:text-cyan-400 transition-colors line-clamp-2">
                        {tool.name}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RadialEcosystemDiagram;
