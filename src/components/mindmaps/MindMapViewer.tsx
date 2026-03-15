import { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';

mermaid.initialize({
  startOnLoad: false,
  theme: 'base',
  themeVariables: {
    primaryColor: '#2563eb',
    primaryTextColor: '#fff',
    primaryBorderColor: '#3b82f6',
    lineColor: '#60a5fa',
    secondaryColor: '#1e293b',
    tertiaryColor: '#1e293b',
    mainBkg: '#1e293b',
    nodeBorder: '#3b82f6',
    clusterBkg: '#0f172a',
    clusterBorder: '#1e293b',
    titleColor: '#f8fafc',
    edgeLabelBackground: '#0f172a',
    nodeTextColor: '#fff',
  },
  securityLevel: 'loose',
  flowchart: {
    useMaxWidth: true,
    htmlLabels: true,
    curve: 'basis',
  },
});

interface MindMapProps {
  chart: string;
}

export default function MindMapViewer({ chart }: MindMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState<string>('');
  const [error, setError] = useState<string>('');

  useEffect(() => {
    const renderChart = async () => {
      if (!containerRef.current) return;
      
      try {
        const id = `mermaid-${Math.random().toString(36).substr(2, 9)}`;
        const { svg } = await mermaid.render(id, chart);
        setSvg(svg);
        setError('');

        // Post-process the SVG to handle contrast issues (border-only approach)
        setTimeout(() => {
          if (!containerRef.current) return;
          const shapes = containerRef.current.querySelectorAll('rect, path, polygon, circle, ellipse');
          shapes.forEach((shape: any) => {
            const style = shape.getAttribute('style') || '';
            const fillMatch = style.match(/fill:\s*([^;!]+)/);
            const fillAttr = shape.getAttribute('fill');
            
            if (fillMatch || fillAttr) {
              const color = fillMatch ? fillMatch[1].trim() : fillAttr;
              // If it's a light color or a custom color, force it to the stroke
              if (color && color !== 'none' && color !== 'transparent' && !color.includes('rgba(0,0,0,0')) {
                shape.style.setProperty('fill', 'rgba(0,0,0,0.5)', 'important');
                shape.style.setProperty('stroke', color, 'important');
                shape.style.setProperty('stroke-width', '2px', 'important');
              }
            }
          });

          // Ensure labels are readable
          const labels = containerRef.current.querySelectorAll('.label, .nodeLabel, label');
          labels.forEach((label: any) => {
            label.style.setProperty('color', '#ffffff', 'important');
            label.style.setProperty('fill', '#ffffff', 'important');
          });
        }, 100);
      } catch (err) {
        console.error('Mermaid error:', err);
        setError('Error al renderizar el diagrama');
      }
    };

    renderChart();
  }, [chart]);

  if (error) {
    return (
      <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div 
      ref={containerRef}
      className="w-full overflow-x-auto p-4 bg-white/5 rounded-lg mermaid-container"
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

// Add CSS to handle custom styled nodes with colored borders and transparent backgrounds
if (typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    .mermaid-container .node label,
    .mermaid-container .node span,
    .mermaid-container .node p,
    .mermaid-container .label {
      color: #ffffff !important;
      text-shadow: 0 1px 2px rgba(0,0,0,0.8);
    }
    
    /* Target the shapes directly because Mermaid puts styles there with !important */
    .mermaid-container .node rect[style*="fill"],
    .mermaid-container .node path[style*="fill"],
    .mermaid-container .node polygon[style*="fill"],
    .mermaid-container .node circle[style*="fill"],
    .mermaid-container .node ellipse[style*="fill"] {
      fill: #000000 !important;
      fill-opacity: 1 !important;
      stroke-width: 2.5px !important;
    }

    /* Map specific light backgrounds to colored borders */
    .mermaid-container .node *[style*="#9ff"], .mermaid-container .node *[style*="#9FF"],
    .mermaid-container .node *[fill="#9ff"], .mermaid-container .node *[fill="#9FF"] {
      stroke: #00ffff !important; /* Brighter cian for better visibility */
    }

    .mermaid-container .node *[style*="#9f9"], .mermaid-container .node *[style*="#9F9"],
    .mermaid-container .node *[fill="#9f9"], .mermaid-container .node *[fill="#9F9"] {
      stroke: #00ff00 !important; /* Brighter green for better visibility */
    }
  `;
  document.head.appendChild(style);
}
