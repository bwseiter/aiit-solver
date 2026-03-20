"use client";

import { useEffect, useRef, useState } from "react";
import mermaid from "mermaid";

mermaid.initialize({
  startOnLoad: false,
  theme: "dark",
  themeVariables: {
    background: "#09090b",
    primaryColor: "#3b82f6",
    primaryTextColor: "#f4f4f5",
    primaryBorderColor: "#2563eb",
    lineColor: "#52525b",
    secondaryColor: "#18181b",
    tertiaryColor: "#27272a",
    fontSize: "14px",
  },
});

interface MermaidDiagramProps {
  chart: string;
  index: number;
}

export function MermaidDiagram({ chart, index }: MermaidDiagramProps) {
  const [svg, setSvg] = useState<string>("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const id = `mermaid-${index}-${Date.now()}`;
    mermaid
      .render(id, chart)
      .then(({ svg }) => {
        setSvg(svg);
        setError(null);
      })
      .catch((e: Error) => {
        setError(e?.message ?? "Failed to render diagram");
      });
  }, [chart, index]);

  const handleExport = () => {
    const blob = new Blob([svg], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `architecture-${index + 1}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  if (error) {
    return (
      <div className="rounded-lg border border-red-800 bg-zinc-950 p-4 my-4">
        <p className="text-red-400 text-xs mb-2 font-mono">
          ⚠ Diagram error: {error}
        </p>
        <pre className="text-zinc-500 text-xs overflow-x-auto font-mono whitespace-pre-wrap">
          {chart}
        </pre>
      </div>
    );
  }

  if (!svg) {
    return (
      <div className="h-32 rounded-lg border border-zinc-800 bg-zinc-950 animate-pulse my-4 flex items-center justify-center">
        <span className="text-zinc-600 text-xs font-mono">Rendering diagram...</span>
      </div>
    );
  }

  return (
    <div className="relative my-4 rounded-lg border border-zinc-700 bg-zinc-950 overflow-hidden">
      <div className="flex items-center justify-between px-3 py-2 border-b border-zinc-800 bg-zinc-900">
        <span className="text-zinc-500 text-xs font-mono">Architecture Diagram</span>
        <button
          onClick={handleExport}
          className="text-xs text-zinc-400 hover:text-blue-400 border border-zinc-700 hover:border-blue-500/50 rounded px-2 py-1 bg-zinc-950 transition-colors font-mono"
        >
          Export SVG
        </button>
      </div>
      <div
        className="p-4 overflow-x-auto flex justify-center"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
    </div>
  );
}
