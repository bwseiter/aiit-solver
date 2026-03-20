"use client";

import { useChat } from "ai/react";
import { useEffect, useRef, useState } from "react";
import { Send, RotateCcw, Copy, Check, Download } from "lucide-react";
import { MessageRenderer } from "./MessageRenderer";
import { ScenarioCards } from "./ScenarioCards";
import { downloadChatAsDocx } from "@/lib/chat-to-docx";

export function ChatInterface() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, setInput, setMessages } =
    useChat({ api: "/api/chat" });

  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Auto-scroll to bottom
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Auto-resize textarea
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta) {
      ta.style.height = "auto";
      ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
    }
  }, [input]);

  const handleScenarioSelect = (prompt: string) => {
    setInput(prompt);
    setTimeout(() => textareaRef.current?.focus(), 0);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      if (!isLoading && input.trim()) {
        handleSubmit(e as unknown as React.FormEvent<HTMLFormElement>);
      }
    }
  };

  const handleNewChat = () => {
    setMessages([]);
    setInput("");
    textareaRef.current?.focus();
  };

  const handleCopyMessage = async (id: string, content: string) => {
    await navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col h-screen bg-zinc-950 text-zinc-100">
      {/* Header */}
      <header className="flex-none border-b border-zinc-800 px-6 py-3 flex items-center justify-between">
        <div>
          <h1 className="font-mono text-lg font-bold text-white tracking-widest uppercase">
            AIIT SOLVER
          </h1>
          <p className="text-zinc-600 text-xs font-mono">
            Enterprise IT × Claude — Challenge Everything
          </p>
        </div>
        {messages.length > 0 && (
          <div className="flex items-center gap-2">
            <button
              onClick={() => downloadChatAsDocx(messages)}
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-800 hover:border-zinc-600 rounded-md px-3 py-1.5 transition-colors font-mono"
              title="Download chat as Word doc"
            >
              <Download size={12} />
              Save Chat
            </button>
            <button
              onClick={handleNewChat}
              className="flex items-center gap-1.5 text-xs text-zinc-500 hover:text-zinc-300 border border-zinc-800 hover:border-zinc-600 rounded-md px-3 py-1.5 transition-colors font-mono"
            >
              <RotateCcw size={12} />
              New Chat
            </button>
          </div>
        )}
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
          {messages.length === 0 && (
            <ScenarioCards onSelect={handleScenarioSelect} />
          )}

          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex gap-3 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <div className="flex-none w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-xs font-bold font-mono mt-0.5">
                  AI
                </div>
              )}
              <div
                className={`relative group max-w-[85%] rounded-lg px-4 py-3 ${
                  m.role === "user"
                    ? "bg-blue-700 text-white text-sm leading-relaxed"
                    : "bg-zinc-900 border border-zinc-800"
                }`}
              >
                {m.role === "user" ? (
                  <p className="whitespace-pre-wrap">{m.content}</p>
                ) : (
                  <>
                    <MessageRenderer content={m.content} />
                    <button
                      onClick={() => handleCopyMessage(m.id, m.content)}
                      className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-400 hover:text-zinc-200"
                      title="Copy response"
                    >
                      {copiedId === m.id ? (
                        <Check size={12} className="text-green-400" />
                      ) : (
                        <Copy size={12} />
                      )}
                    </button>
                  </>
                )}
              </div>
              {m.role === "user" && (
                <div className="flex-none w-7 h-7 rounded-md bg-zinc-700 flex items-center justify-center text-xs font-bold font-mono mt-0.5">
                  YOU
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="flex-none w-7 h-7 rounded-md bg-blue-600 flex items-center justify-center text-xs font-bold font-mono">
                AI
              </div>
              <div className="bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                <div className="flex items-center gap-1.5">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>
      </div>

      {/* Input */}
      <div className="flex-none border-t border-zinc-800 px-4 py-3 bg-zinc-950">
        <form
          onSubmit={handleSubmit}
          className="max-w-4xl mx-auto flex gap-2 items-end"
        >
          <textarea
            ref={textareaRef}
            value={input}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            placeholder="Ask about CI/CD, Zero Trust, IaC, incident response, SDLC... Challenge me."
            rows={1}
            className="flex-1 bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 resize-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500/50 transition-colors font-mono leading-relaxed min-h-[46px] max-h-40"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="flex-none p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-30 disabled:cursor-not-allowed rounded-lg transition-colors"
            title="Send (Enter)"
          >
            <Send size={16} />
          </button>
        </form>
        <p className="text-center text-zinc-700 text-xs mt-2 font-mono">
          Enter to send · Shift+Enter for newline
        </p>
      </div>
    </div>
  );
}
