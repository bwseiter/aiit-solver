"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { MermaidDiagram } from "./MermaidDiagram";
import type { Components } from "react-markdown";

interface MessageRendererProps {
  content: string;
}

export function MessageRenderer({ content }: MessageRendererProps) {
  // Split content on mermaid code fences
  const parts = content.split(/(```mermaid[\s\S]*?```)/g);
  let diagramIndex = 0;

  const markdownComponents: Components = {
    code({ className, children, ...props }) {
      // Block code (not mermaid — those are extracted above)
      const isInline = !className;
      if (isInline) {
        return (
          <code
            className="bg-zinc-800 text-blue-300 rounded px-1 py-0.5 text-xs font-mono"
            {...props}
          >
            {children}
          </code>
        );
      }
      const lang = className?.replace("language-", "") ?? "";
      return (
        <div className="my-3 rounded-lg border border-zinc-700 overflow-hidden">
          {lang && (
            <div className="px-3 py-1.5 bg-zinc-900 border-b border-zinc-700">
              <span className="text-zinc-500 text-xs font-mono">{lang}</span>
            </div>
          )}
          <pre className="bg-zinc-950 p-4 overflow-x-auto">
            <code className="text-zinc-300 text-xs font-mono">{children}</code>
          </pre>
        </div>
      );
    },
    h3({ children }) {
      return (
        <h3 className="text-blue-400 font-semibold text-sm mt-5 mb-2 border-b border-zinc-800 pb-1">
          {children}
        </h3>
      );
    },
    h2({ children }) {
      return (
        <h2 className="text-zinc-100 font-bold text-base mt-6 mb-2">
          {children}
        </h2>
      );
    },
    strong({ children }) {
      return <strong className="text-zinc-100 font-semibold">{children}</strong>;
    },
    ul({ children }) {
      return (
        <ul className="list-disc list-outside ml-4 space-y-1 my-2">{children}</ul>
      );
    },
    ol({ children }) {
      return (
        <ol className="list-decimal list-outside ml-4 space-y-1 my-2">{children}</ol>
      );
    },
    li({ children }) {
      return <li className="text-zinc-300 text-sm">{children}</li>;
    },
    p({ children }) {
      return <p className="text-zinc-300 text-sm leading-relaxed my-2">{children}</p>;
    },
    a({ href, children }) {
      return (
        <a
          href={href}
          className="text-blue-400 hover:text-blue-300 underline underline-offset-2"
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    },
    table({ children }) {
      return (
        <div className="my-3 overflow-x-auto rounded-lg border border-zinc-700">
          <table className="w-full text-xs">{children}</table>
        </div>
      );
    },
    th({ children }) {
      return (
        <th className="px-3 py-2 text-left text-zinc-300 font-semibold bg-zinc-900 border-b border-zinc-700">
          {children}
        </th>
      );
    },
    td({ children }) {
      return (
        <td className="px-3 py-2 text-zinc-400 border-b border-zinc-800">
          {children}
        </td>
      );
    },
  };

  return (
    <div className="space-y-1">
      {parts.map((part, i) => {
        if (part.startsWith("```mermaid")) {
          const chart = part
            .replace(/^```mermaid\n?/, "")
            .replace(/\n?```$/, "")
            .trim();
          const idx = diagramIndex++;
          return <MermaidDiagram key={i} chart={chart} index={idx} />;
        }
        if (!part.trim()) return null;
        return (
          <ReactMarkdown
            key={i}
            remarkPlugins={[remarkGfm]}
            components={markdownComponents}
          >
            {part}
          </ReactMarkdown>
        );
      })}
    </div>
  );
}
