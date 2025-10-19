import React from 'react'
import MessageItem from './MessageItem'
import TypingBubble from './TypingBubble'

const MessageList = ({ messages, botTyping, listRef, endRef }) => (
  <div className="mx-auto max-w-3xl px-4 py-6">
    <div
      ref={listRef}
      className="h-[75vh] overflow-y-auto rounded-2xl bg-gradient-to-b from-white/5 to-transparent p-4 ring-1 ring-white/10"
    >
      <div className="space-y-4">
        {messages.length === 0 && (
          <div className="text-center text-sm text-white/60 py-16">
            <p className="font-medium text-white/80">Welcome to Design Devi</p>
            <p className="mt-1">Ask for UI ideas, copy suggestions, or design tips.</p>
          </div>
        )}

        {messages.map((m) => (
          <MessageItem key={m.id} msg={m} />
        ))}

        {botTyping && <TypingBubble />}

        <div ref={endRef} />
      </div>
    </div>
  </div>
)

export default MessageList
