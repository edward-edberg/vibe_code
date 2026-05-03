"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Sparkles, RotateCcw } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const STARTER_QUESTIONS = [
  "Tell me about your research on LinnOS!",
  "What are you working on at UW-Madison?",
  "How did you get into quantum computing?",
  "What's your background before the PhD?",
  "What publications do you have?",
  "What programming languages do you use?",
];

export default function TwinPage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [streamingText, setStreamingText] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingText]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;

    const userMessage: Message = { role: "user", content: text.trim() };
    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    setStreamingText("");

    try {
      const res = await fetch("/api/twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: newMessages }),
      });

      if (!res.ok) throw new Error("API error");

      const reader = res.body!.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        accumulated += chunk;
        setStreamingText(accumulated);
      }

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: accumulated },
      ]);
      setStreamingText("");
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Hmm, something went wrong on my end! Try again in a moment.",
        },
      ]);
      setStreamingText("");
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  }

  function reset() {
    setMessages([]);
    setStreamingText("");
    setInput("");
    inputRef.current?.focus();
  }

  const showWelcome = messages.length === 0 && !loading;

  return (
    <main className="min-h-screen pt-20 pb-8 px-4">
      <div className="max-w-3xl mx-auto flex flex-col h-[calc(100vh-7rem)]">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyber-cyan/20 to-cyber-purple/20 border border-cyber-cyan/40 flex items-center justify-center">
                <Bot size={20} className="text-cyber-cyan" />
              </div>
              <span className="absolute bottom-0 right-0 w-3 h-3 bg-cyber-green rounded-full border-2 border-cyber-dark" />
            </div>
            <div>
              <h1 className="font-mono text-sm font-semibold text-cyber-cyan text-glow-cyan">
                edward.twin()
              </h1>
              <p className="font-mono text-xs text-slate-500">
                <span className="text-cyber-green">●</span> online · digital
                twin
              </p>
            </div>
          </div>
          {messages.length > 0 && (
            <button
              onClick={reset}
              className="flex items-center gap-1.5 font-mono text-xs text-slate-500 hover:text-cyber-cyan transition-colors px-3 py-1.5 rounded border border-transparent hover:border-cyber-cyan/20"
            >
              <RotateCcw size={12} />
              reset
            </button>
          )}
        </div>

        {/* Chat window */}
        <div className="flex-1 overflow-y-auto cyber-card rounded-xl p-4 space-y-4 min-h-0">
          {showWelcome && (
            <div className="h-full flex flex-col items-center justify-center text-center gap-6 py-8">
              <div className="relative">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyber-cyan/20 to-cyber-purple/20 border border-cyber-cyan/30 flex items-center justify-center">
                  <Sparkles size={28} className="text-cyber-cyan" />
                </div>
                <div className="absolute inset-0 rounded-full animate-ping bg-cyber-cyan/10" />
              </div>
              <div>
                <h2 className="font-mono text-xl font-bold gradient-text mb-2">
                  Hey! I&apos;m Edward&apos;s Digital Twin
                </h2>
                <p className="text-slate-400 text-sm max-w-md">
                  Ask me anything about my research, publications, background, or
                  what I&apos;m working on. I&apos;m here to chat!
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full max-w-lg">
                {STARTER_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="text-left font-mono text-xs px-3 py-2.5 rounded-lg border border-cyber-border hover:border-cyber-cyan/40 hover:bg-cyber-cyan/5 text-slate-400 hover:text-cyber-cyan transition-all duration-200"
                  >
                    <span className="text-cyber-cyan mr-1">›</span> {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex gap-3 ${
                msg.role === "user" ? "flex-row-reverse" : "flex-row"
              }`}
            >
              <div
                className={`flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border ${
                  msg.role === "user"
                    ? "bg-cyber-purple/20 border-cyber-purple/40"
                    : "bg-cyber-cyan/10 border-cyber-cyan/30"
                }`}
              >
                {msg.role === "user" ? (
                  <User size={14} className="text-cyber-purple" />
                ) : (
                  <Bot size={14} className="text-cyber-cyan" />
                )}
              </div>
              <div
                className={`max-w-[80%] rounded-xl px-4 py-2.5 font-mono text-sm leading-relaxed ${
                  msg.role === "user"
                    ? "bg-cyber-purple/10 border border-cyber-purple/20 text-slate-200"
                    : "bg-slate-900/60 border border-cyber-border text-slate-300"
                }`}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Streaming response */}
          {streamingText && (
            <div className="flex gap-3 flex-row">
              <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border bg-cyber-cyan/10 border-cyber-cyan/30">
                <Bot size={14} className="text-cyber-cyan" />
              </div>
              <div className="max-w-[80%] rounded-xl px-4 py-2.5 font-mono text-sm leading-relaxed bg-slate-900/60 border border-cyber-border text-slate-300">
                {streamingText}
                <span className="cursor-blink text-cyber-cyan" />
              </div>
            </div>
          )}

          {/* Loading dots */}
          {loading && !streamingText && (
            <div className="flex gap-3 flex-row">
              <div className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center border bg-cyber-cyan/10 border-cyber-cyan/30">
                <Bot size={14} className="text-cyber-cyan" />
              </div>
              <div className="rounded-xl px-4 py-3 bg-slate-900/60 border border-cyber-border flex items-center gap-1.5">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-cyber-cyan/60 animate-bounce"
                    style={{ animationDelay: `${i * 0.15}s` }}
                  />
                ))}
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="mt-3">
          <div className="flex gap-2 items-end cyber-card rounded-xl px-3 py-2">
            <textarea
              ref={inputRef}
              rows={1}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
                e.target.style.height = "auto";
                e.target.style.height =
                  Math.min(e.target.scrollHeight, 120) + "px";
              }}
              onKeyDown={handleKeyDown}
              placeholder="Ask me anything..."
              disabled={loading}
              className="flex-1 bg-transparent font-mono text-sm text-slate-200 placeholder-slate-600 resize-none outline-none py-1 min-h-[28px]"
            />
            <button
              onClick={() => sendMessage(input)}
              disabled={loading || !input.trim()}
              className="flex-shrink-0 w-8 h-8 rounded-lg bg-cyber-cyan/10 border border-cyber-cyan/30 flex items-center justify-center hover:bg-cyber-cyan/20 hover:border-cyber-cyan/60 transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <Send size={14} className="text-cyber-cyan" />
            </button>
          </div>
          <p className="font-mono text-xs text-slate-600 text-center mt-2">
            Enter to send · Shift+Enter for new line
          </p>
        </div>
      </div>
    </main>
  );
}
