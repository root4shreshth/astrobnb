"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

/* Inline bot avatar — friendly headset-wearing agent */
function BotAvatar({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <div className={cn("relative shrink-0", className)} style={{ width: size, height: size }}>
      <Image
        src="/images/logo.png"
        alt="AstroBnB"
        width={size}
        height={size}
        className="h-full w-full rounded-full object-contain bg-white p-0.5"
      />
    </div>
  );
}

const INITIAL_MESSAGE: Message = {
  id: "welcome",
  role: "assistant",
  content:
    "Hey there! 👋 I'm the AstroBnB Assistant. Whether you're curious about our management services, the 80/20 revenue split, or how much your property could earn — I'm here to help. What can I do for you?",
};

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasNewMessage, setHasNewMessage] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  // Auto-open hint after 5 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      if (!open) setHasNewMessage(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [open]);

  const sendMessageText = async (text: string) => {
    if (!text || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      // Build history (exclude welcome message)
      const history = messages
        .filter((m) => m.id !== "welcome")
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, history }),
      });

      const data = await res.json();

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          data.reply ||
          "Sorry, I'm having trouble right now. Please try again or email us at admin@astrobnb.ca.",
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content:
            "Oops, something went wrong. Please try again or reach us at admin@astrobnb.ca.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = () => {
    const trimmed = input.trim();
    if (trimmed) sendMessageText(trimmed);
  };

  const sendQuickReply = (text: string) => {
    sendMessageText(text);
  };

  return (
    <>
      {/* Chat bubble trigger */}
      <button
        onClick={() => {
          setOpen(!open);
          setHasNewMessage(false);
        }}
        className={cn(
          "fixed bottom-6 right-6 z-50 flex h-[60px] w-[60px] items-center justify-center rounded-full shadow-lg transition-all duration-300 hover:scale-110 active:scale-95",
          open
            ? "bg-dark-800 border border-white/10"
            : "bg-gradient-to-br from-accent-400 to-accent-600 shadow-accent-500/40 hover:shadow-accent-500/60"
        )}
        aria-label={open ? "Close chat" : "Open chat"}
      >
        {open ? (
          <svg className="h-5 w-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <BotAvatar size={38} />
        )}

        {/* Notification dot */}
        {hasNewMessage && !open && (
          <span className="absolute -top-1 -right-1 flex h-4 w-4">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-4 w-4 rounded-full bg-green-500 border-2 border-dark-900" />
          </span>
        )}

        {/* Online ring pulse */}
        {!open && (
          <span className="absolute inset-0 rounded-full animate-[ping_3s_ease-in-out_infinite] bg-accent-500/20" />
        )}
      </button>

      {/* Chat window */}
      <div
        className={cn(
          "fixed bottom-24 right-6 z-50 flex w-[360px] max-w-[calc(100vw-48px)] flex-col rounded-2xl border border-white/10 bg-dark-900 shadow-2xl shadow-black/50 transition-all duration-300",
          open
            ? "translate-y-0 opacity-100 scale-100 pointer-events-auto"
            : "translate-y-4 opacity-0 scale-95 pointer-events-none"
        )}
        style={{ height: "min(500px, calc(100vh - 140px))" }}
      >
        {/* Header */}
        <div className="flex items-center gap-3 border-b border-white/5 px-5 py-4">
          <div className="relative">
            <BotAvatar size={36} />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-dark-900 bg-green-500" />
          </div>
          <div className="flex-1">
            <h3 className="text-sm font-bold text-white">AstroBnB Assistant</h3>
            <p className="text-[10px] font-medium text-white/30">Powered by AI • Always online</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 hide-scrollbar">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={cn(
                "flex gap-2.5",
                msg.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {msg.role === "assistant" && (
                <BotAvatar size={28} className="mt-1" />
              )}
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-[13px] leading-relaxed",
                  msg.role === "user"
                    ? "rounded-br-md bg-accent-500 text-white"
                    : "rounded-bl-md bg-white/[0.05] text-white/80 border border-white/5"
                )}
              >
                {msg.content}
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {loading && (
            <div className="flex gap-2.5">
              <BotAvatar size={28} className="mt-1" />
              <div className="rounded-2xl rounded-bl-md bg-white/[0.05] border border-white/5 px-4 py-3">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/30 [animation-delay:0ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/30 [animation-delay:150ms]" />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-white/30 [animation-delay:300ms]" />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick replies (show only when there's just the welcome message) */}
        {messages.length === 1 && (
          <div className="flex flex-wrap gap-2 px-4 pb-2">
            {[
              "How does AstroBnB work?",
              "What's the 80/20 split?",
              "How much can I earn?",
            ].map((q) => (
              <button
                key={q}
                onClick={() => {
                  setInput(q);
                  // Use a ref-like approach: set input and trigger send
                  setTimeout(() => sendQuickReply(q), 50);
                }}
                className="rounded-full border border-accent-500/20 bg-accent-500/5 px-3 py-1.5 text-[11px] font-medium text-accent-400 transition-colors hover:bg-accent-500/10 hover:border-accent-500/30"
              >
                {q}
              </button>
            ))}
          </div>
        )}

        {/* Input */}
        <form
          id="chatbot-form"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="flex items-center gap-2 border-t border-white/5 px-4 py-3"
        >
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about our services..."
            className="flex-1 bg-transparent text-sm text-white placeholder:text-white/25 outline-none"
            disabled={loading}
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full transition-all duration-200",
              input.trim() && !loading
                ? "bg-accent-500 text-white hover:bg-accent-400 scale-100"
                : "bg-white/5 text-white/20 scale-90"
            )}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
            </svg>
          </button>
        </form>
      </div>
    </>
  );
}
