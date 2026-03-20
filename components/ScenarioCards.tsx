"use client";

import { GitBranch, Shield, Server, AlertTriangle, Lock, Zap } from "lucide-react";
import { SCENARIOS } from "@/lib/scenarios";
import type { LucideIcon } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  GitBranch,
  Shield,
  Server,
  AlertTriangle,
  Lock,
  Zap,
};

interface ScenarioCardsProps {
  onSelect: (prompt: string) => void;
}

export function ScenarioCards({ onSelect }: ScenarioCardsProps) {
  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Hero */}
      <div className="text-center mb-10 mt-4">
        <div className="inline-flex items-center gap-2 text-blue-500 text-xs font-mono border border-blue-500/30 bg-blue-500/10 rounded-full px-3 py-1 mb-4">
          <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse" />
          Enterprise IT Advisor · Powered by Claude
        </div>
        <h2 className="text-2xl font-bold text-zinc-100 mb-2">
          Challenge Everything
        </h2>
        <p className="text-zinc-500 text-sm max-w-lg mx-auto">
          Pick a scenario or ask anything. Every answer starts with the traditional
          IT approach — then shows exactly where AI fits in.
        </p>
      </div>

      {/* Scenario grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
        {SCENARIOS.map((scenario) => {
          const Icon = ICON_MAP[scenario.icon] ?? Zap;
          return (
            <button
              key={scenario.id}
              onClick={() => onSelect(scenario.prompt)}
              className="group text-left p-4 rounded-lg border border-zinc-800 bg-zinc-900 hover:border-blue-500/50 hover:bg-zinc-800/80 transition-all duration-150"
            >
              <div className="flex items-start gap-3">
                <div className="p-2 rounded-md bg-zinc-800 group-hover:bg-blue-500/10 border border-zinc-700 group-hover:border-blue-500/30 transition-colors">
                  <Icon size={16} className="text-zinc-400 group-hover:text-blue-400 transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-zinc-100 text-sm font-semibold mb-0.5 group-hover:text-white">
                    {scenario.title}
                  </p>
                  <p className="text-zinc-500 text-xs group-hover:text-zinc-400">
                    {scenario.description}
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="text-center text-zinc-700 text-xs mt-8">
        Type your own question below or click a scenario to start
      </p>
    </div>
  );
}
