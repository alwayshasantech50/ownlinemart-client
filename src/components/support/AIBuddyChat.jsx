"use client";

import { useEffect, useRef, useState } from "react";

import Link from "next/link";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import { ArrowUpRight, Bot, Send, Sparkles, Trash2, X } from "lucide-react";

import { requestSupportReply } from "@/lib/support-api";

import AIBuddyLauncher from "./AIBuddyLauncher";

const MAX_MESSAGE_LENGTH = 400;

const suggestedQuestions = [
  "How can I buy a product?",
  "How can I download my purchases?",
  "How can I become a seller?",
  "How does the AI Product Finder work?",
  "How was this website built?",
  "How do I add or update my profile photo?",
];

const welcomeMessage = {
  id: "welcome",

  role: "assistant",

  content:
    "Hi there! 👋 I'm AI Buddy22L 😉, your OwnlineMart assistant. How can I help you today?",

  links: [],
};

const AIBuddyChat = ({ open, onOpenChange }) => {
  const reduceMotion = useReducedMotion();

  const [messages, setMessages] = useState([welcomeMessage]);

  const [draft, setDraft] = useState("");

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const messageListRef = useRef(null);

  const launcherRef = useRef(null);

  const closeRef = useRef(null);

  const activeRequest = useRef(null);

  const nextMessageId = useRef(1);

  const wasOpen = useRef(false);

  // Automatically scroll to the latest message.

  useEffect(() => {
    const container = messageListRef.current;

    if (open && container) {
      container.scrollTop = container.scrollHeight;
    }
  }, [messages, loading, open, error]);

  // Keyboard accessibility and focus management.

  useEffect(() => {
    if (open) {
      closeRef.current?.focus();
    } else if (wasOpen.current) {
      launcherRef.current?.focus();
    }

    wasOpen.current = open;
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onOpenChange(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onOpenChange]);

  // Cancel ongoing requests when unmounting.

  useEffect(() => {
    return () => {
      activeRequest.current?.abort();

      activeRequest.current = null;
    };
  }, []);

  const sendMessage = async (value) => {
    const message = String(value).trim();

    if (
      !message ||
      message.length > MAX_MESSAGE_LENGTH ||
      activeRequest.current
    ) {
      return;
    }

    const controller = new AbortController();

    activeRequest.current = controller;

    const timer = setTimeout(() => {
      controller.abort();
    }, 15000);

    const userMessageId = nextMessageId.current++;

    setDraft("");

    setError("");

    setLoading(true);

    setMessages((previous) =>
      [
        ...previous,
        {
          id: userMessageId,
          role: "user",
          content: message,
          links: [],
        },
      ].slice(-40),
    );

    try {
      const reply = await requestSupportReply(message, controller.signal);

      if (activeRequest.current !== controller) {
        return;
      }

      setMessages((previous) =>
        [
          ...previous,
          {
            id: nextMessageId.current++,
            role: "assistant",
            content: reply.answer,
            source: reply.source,
            links: reply.links,
          },
        ].slice(-40),
      );
    } catch (error) {
      if (activeRequest.current !== controller) {
        return;
      }

      setMessages((previous) =>
        previous.filter((item) => item.id !== userMessageId),
      );

      setDraft(message);

      setError(
        error.name === "AbortError"
          ? "The response took too long. Please try again."
          : error.message,
      );
    } finally {
      clearTimeout(timer);

      if (activeRequest.current === controller) {
        activeRequest.current = null;

        setLoading(false);
      }
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    sendMessage(draft);
  };

  const clearConversation = () => {
    if (activeRequest.current) return;

    setMessages([welcomeMessage]);

    setDraft("");

    setError("");
  };

  return (
    <AnimatePresence>
      {!open ? (
        <AIBuddyLauncher
          key="launcher"
          launcherRef={launcherRef}
          onOpen={() => onOpenChange(true)}
        />
      ) : (
        <motion.section
          key="chat"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ai-buddy22l-title"
          initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.96 }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={reduceMotion ? undefined : { opacity: 0, y: 18, scale: 0.96 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] top-[max(0.75rem,env(safe-area-inset-top))] z-[60] flex min-h-0 flex-col overflow-hidden rounded-3xl border border-violet-200 bg-base-100 shadow-2xl sm:bottom-6 sm:left-auto sm:right-6 sm:top-auto sm:h-[min(34rem,calc(100dvh_-_3rem))] sm:w-[390px]"
        >
          {/* Chat header */}

          <header className="flex shrink-0 items-center gap-3 bg-linear-to-r from-violet-700 to-violet-600 px-4 py-4 text-white">
            <motion.div
              animate={reduceMotion ? undefined : { rotate: [0, -8, 8, 0] }}
              transition={{
                duration: 0.7,
              }}
              className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/20"
            >
              <Bot size={27} aria-hidden="true" />
            </motion.div>

            <div className="min-w-0 flex-1">
              <h2
                id="ai-buddy22l-title"
                className="truncate text-lg font-extrabold"
              >
                AI Buddy22L
              </h2>

              <p className="mt-0.5 text-xs text-violet-100">
                OwnlineMart assistant
              </p>
            </div>

            <button
              type="button"
              aria-label="Clear conversation"
              title="Clear conversation"
              disabled={loading}
              onClick={clearConversation}
              className="flex size-9 items-center justify-center rounded-xl transition-colors hover:bg-white/20 disabled:opacity-40"
            >
              <Trash2 size={18} />
            </button>

            <button
              ref={closeRef}
              type="button"
              aria-label="Close chatbot"
              title="Close chatbot"
              onClick={() => onOpenChange(false)}
              className="flex size-9 items-center justify-center rounded-xl transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
            >
              <X size={22} />
            </button>
          </header>

          {/* Chat messages */}

          <div
            ref={messageListRef}
            role="log"
            aria-label="Conversation"
            aria-live="polite"
            className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain bg-base-200/40 p-4"
          >
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={reduceMotion ? false : { opacity: 0, y: 8 }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                className={`flex items-start gap-2 ${
                  message.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                {message.role === "assistant" && (
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-primary">
                    <Bot size={19} aria-hidden="true" />
                  </span>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 ${
                    message.role === "user"
                      ? "rounded-br-md bg-primary text-primary-content"
                      : "rounded-tl-md border border-base-300 bg-base-100"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words text-sm leading-6">
                    {message.content}
                  </p>

                  {message.links.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {message.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          onClick={() => onOpenChange(false)}
                          className="flex items-center justify-between gap-2 rounded-lg border border-violet-200 bg-violet-50 px-3 py-2 text-xs font-semibold text-primary transition-colors hover:bg-violet-100"
                        >
                          {link.label}

                          <ArrowUpRight size={14} />
                        </Link>
                      ))}
                    </div>
                  )}

                  {message.source === "ai" && (
                    <p className="mt-3 flex items-center gap-1 text-[10px] font-medium text-primary">
                      <Sparkles size={12} />
                      Gemini-assisted response
                    </p>
                  )}

                  {message.source === "standard" && (
                    <p className="mt-3 text-[10px] text-base-content/50">
                      Marketplace support
                    </p>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Suggested questions */}

            {messages.length === 1 && !loading && (
              <div className="space-y-2 pl-10">
                <p className="text-xs font-semibold text-base-content/60">
                  Suggested questions
                </p>

                {suggestedQuestions.map((question) => (
                  <button
                    key={question}
                    type="button"
                    onClick={() => sendMessage(question)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-violet-200 bg-base-100 px-3 py-3 text-left text-xs font-medium text-primary transition-colors hover:bg-violet-50 active:bg-violet-100"
                  >
                    {question}

                    <ArrowUpRight size={14} className="shrink-0" />
                  </button>
                ))}
              </div>
            )}

            {/* Animated typing indicator */}

            {loading && (
              <div
                role="status"
                aria-label="AI Buddy22L is responding"
                className="flex items-start gap-2"
              >
                <span className="flex size-8 items-center justify-center rounded-full bg-violet-100 text-primary">
                  <Bot size={19} />
                </span>

                <div className="flex items-center gap-1.5 rounded-2xl border border-base-300 bg-base-100 px-4 py-4">
                  {[0, 1, 2].map((index) => (
                    <motion.span
                      key={index}
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              y: [0, -5, 0],
                              opacity: [0.5, 1, 0.5],
                            }
                      }
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : {
                              duration: 0.7,
                              repeat: Infinity,
                              delay: index * 0.15,
                            }
                      }
                      className="size-2 rounded-full bg-primary"
                    />
                  ))}
                </div>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-3 text-xs leading-5 text-red-700"
              >
                {error}
              </p>
            )}
          </div>

          {/* Message input */}

          <footer className="shrink-0 border-t border-base-300 bg-base-100 p-3">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                aria-label="Chat message"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                maxLength={MAX_MESSAGE_LENGTH}
                disabled={loading}
                placeholder="Ask about OwnlineMart..."
                className="input min-w-0 flex-1 rounded-xl"
              />

              <motion.button
                type="submit"
                aria-label="Send message"
                disabled={loading || !draft.trim()}
                whileTap={reduceMotion ? undefined : { scale: 0.9 }}
                className="btn btn-primary btn-square rounded-xl"
              >
                {loading ? (
                  <span className="loading loading-spinner loading-sm" />
                ) : (
                  <Send size={19} />
                )}
              </motion.button>
            </form>

            <p className="mt-2 text-center text-[10px] leading-4 text-base-content/50">
              Never share passwords or payment details.
            </p>
          </footer>
        </motion.section>
      )}
    </AnimatePresence>
  );
};

export default AIBuddyChat;
