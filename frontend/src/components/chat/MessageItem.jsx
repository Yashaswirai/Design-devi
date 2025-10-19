import React from 'react'
import Avatar from './Avatar'
import MarkdownMessage from './MarkdownMessage'

const MessageItem = ({ msg }) => {
  const isUser = msg.role === 'user'
  return (
    <div className={`flex items-start gap-3 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser && <Avatar role="bot" />}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm leading-relaxed shadow-sm ${
          isUser
            ? 'bg-gradient-to-br from-indigo-600/20 to-fuchsia-600/20 text-indigo-100 ring-1 ring-indigo-500/30'
            : 'bg-gray-800/70 text-gray-100 ring-1 ring-white/10'
        }`}
      >
        {isUser ? (
          <p className="whitespace-pre-wrap break-words">{msg.content}</p>
        ) : (
          <MarkdownMessage content={msg.content} />
        )}
        {msg.timestamp && (
          <span className="mt-1 block text-[10px] text-white/40">
            {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        )}
      </div>
      {isUser && <Avatar role="user" />}
    </div>
  )
}

export default MessageItem
