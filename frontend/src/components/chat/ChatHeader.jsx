import React from 'react'
import { Link } from 'react-router-dom'

const ChatHeader = ({ isConnected, onClear }) => (
  <header className="sticky top-0 z-10 border-b border-white/10 ">
    <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-white/80 hover:text-white hover:bg-white/5 ring-1 ring-transparent hover:ring-white/10 transition"
          aria-label="Go back to Home"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Home
        </Link>
        <div>
          <h1 className="text-lg font-semibold tracking-tight">Design Devi Bot</h1>
          <p className="text-xs text-white/50">Conversational design assistant</p>
        </div>
      </div>
      <div className="flex items-center gap-2 text-xs">
        <span className={`h-2 w-2 rounded-full ${isConnected ? 'bg-emerald-400' : 'bg-red-400'}`} />
        <span className="text-white/60">{isConnected ? 'Online' : 'Offline'}</span>
        {onClear && (
          <button
            type="button"
            className="ml-3 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-white/80 hover:text-white hover:bg-white/5 ring-1 ring-white/10"
            onClick={() => {
              // simple confirmation to prevent accidental clears
              if (window.confirm('Clear all chat messages? This cannot be undone.')) {
                onClear();
              }
            }}
            title="Clear chat history"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M3 6h18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <path d="M6 6l1 14a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-14" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
            Clear
          </button>
        )}
      </div>
    </div>
  </header>
)

export default ChatHeader
