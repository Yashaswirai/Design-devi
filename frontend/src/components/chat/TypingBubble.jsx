import React from 'react'
import Avatar from './Avatar'

const TypingBubble = () => (
  <div className="flex items-start gap-3">
    <Avatar role="bot" />
    <div className="max-w-[80%] rounded-2xl px-4 py-2 text-sm bg-gray-800/70 ring-1 ring-white/10">
      <div className="flex items-center gap-1">
        <span className="h-2 w-2 rounded-full bg-white/50 animate-bounce [animation-delay:-200ms]"></span>
        <span className="h-2 w-2 rounded-full bg-white/50 animate-bounce [animation-delay:-100ms]"></span>
        <span className="h-2 w-2 rounded-full bg-white/50 animate-bounce"></span>
      </div>
    </div>
  </div>
)

export default TypingBubble
