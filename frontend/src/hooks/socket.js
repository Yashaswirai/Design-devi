import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { io } from "socket.io-client";

// Simple in-memory singleton to avoid multiple socket connections across hot reloads
let socketSingleton = null;

const getSocket = () => {
  if (socketSingleton) return socketSingleton;
  const url = import.meta.env.VITE_SOCKET_URL || "http://localhost:3000";
  socketSingleton = io(url, {
    // Allow polling fallback for robust initial handshake across environments
    transports: ["websocket", "polling"],
    withCredentials: true,
    autoConnect: true,
    reconnection: true,
    reconnectionAttempts: Infinity,
    reconnectionDelay: 500,
    reconnectionDelayMax: 5000,
    timeout: 20000,
  });
  return socketSingleton;
};

// Export a helper to ensure socket is created and connected at app start
export const ensureSocket = () => getSocket();

let idCounter = 0;
const nextId = () => `${Date.now()}-${idCounter++}`;
const STORAGE_KEY = "chatMessages";

export function useChat() {
  const [messages, setMessages] = useState(() => {
    // hydrate from localStorage for persistence across route changes
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (err) {
      console.warn("Failed to parse chatMessages from localStorage", err);
    }
    return [];
  });
  const [isConnected, setIsConnected] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [error, setError] = useState(null);
  const pendingBotTimeout = useRef(null);

  useEffect(() => {
    const s = getSocket();

    // Set initial connection state immediately in case we're already connected
    setIsConnected(!!s.connected);

    const onConnect = () => setIsConnected(true);
    const onDisconnect = () => setIsConnected(false);
    const onError = (err) => setError(err?.message || "Socket error");

    // When we receive AI response
    const onAIResponse = (payload) => {
      // Stop typing indicator
      setIsTyping(false);
      if (pendingBotTimeout.current) {
        clearTimeout(pendingBotTimeout.current);
        pendingBotTimeout.current = null;
      }
      const text = typeof payload === "string" ? payload : payload?.message;
      if (!text) return;
      setMessages((prev) => {
        const next = [
          ...prev,
          {
            id: nextId(),
            role: "bot",
            content: text,
            timestamp: Date.now(),
          },
        ];
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch (err) {
          console.warn("Failed to persist chatMessages", err);
        }
        return next;
      });
    };

    s.on("connect", onConnect);
    s.on("disconnect", onDisconnect);
    s.on("connect_error", onError);
    s.on("ai-response", onAIResponse);

    // Cleanup on unmount
    return () => {
      s.off("connect", onConnect);
      s.off("disconnect", onDisconnect);
      s.off("connect_error", onError);
      s.off("ai-response", onAIResponse);
    };
  }, []);

  const sendMessage = useCallback((text) => {
    const s = getSocket();
    const message = String(text || "").trim();
    if (!message) return;
    // Optimistically append user message
    setMessages((prev) => {
      const next = [
        ...prev,
        { id: nextId(), role: "user", content: message, timestamp: Date.now() },
      ];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch (err) {
        console.warn("Failed to persist chatMessages", err);
      }
      return next;
    });

    // Show typing indicator after a short delay for realism if response is slow
    if (pendingBotTimeout.current) clearTimeout(pendingBotTimeout.current);
    pendingBotTimeout.current = setTimeout(() => setIsTyping(true), 200);

    s.emit("chatMessage", message);
  }, []);

  const clearMessages = useCallback(() => {
    // stop any typing indicator timers
    if (pendingBotTimeout.current) {
      clearTimeout(pendingBotTimeout.current);
      pendingBotTimeout.current = null;
    }
    setIsTyping(false);
    // clear state and localStorage
    setMessages([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
	  // also clear on backend
	  fetch((import.meta.env.VITE_API_URL || "http://localhost:3000") + "/api/chat/clear", { method: "DELETE" });
    } catch (err) {
      console.warn("Failed to clear chatMessages", err);
    }
  }, []);

  return useMemo(
    () => ({ messages, sendMessage, clearMessages, isConnected, isTyping, error }),
    [messages, sendMessage, clearMessages, isConnected, isTyping, error]
  );
}
