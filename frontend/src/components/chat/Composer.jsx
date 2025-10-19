import React from 'react'

const Composer = ({ value, onChange, onSubmit, canSend, isConnected }) => (
  <footer className="sticky bottom-0 border-t border-white/10 ">
    <div className="mx-auto max-w-3xl px-4 py-4">
      <form onSubmit={onSubmit} className="flex items-end gap-3">
        <textarea
          value={value}
          onChange={onChange}
          placeholder={isConnected ? 'Type your message…' : 'Connecting to server…'}
          rows={1}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
              e.preventDefault()
              if (canSend) onSubmit(e)
            }
          }}
          className="flex-1 resize-none rounded-xl bg-white/5 px-4 py-3 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/40 focus:ring-indigo-400/40"
        />
        <button
          type="submit"
          disabled={!canSend}
          className={`inline-flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition ${
            canSend
              ? 'bg-indigo-600 text-white hover:bg-indigo-500 active:bg-indigo-700'
              : 'bg-white/10 text-white/40 cursor-not-allowed'
          }`}
          aria-label="Send message"
          title="Send"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="-ml-0.5"
          >
            <path d="M5 12h9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M12 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Send
        </button>
      </form>
    </div>
  </footer>
)

export default Composer
