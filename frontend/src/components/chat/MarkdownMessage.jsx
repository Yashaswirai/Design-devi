import React from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const MarkdownMessage = ({ content }) => {
  return (
    <div className="prose prose-invert max-w-none text-gray-100 prose-p:my-2 prose-pre:my-2 prose-pre:bg-black/30 prose-pre:border prose-pre:border-white/10 prose-code:bg-black/30 prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:border prose-code:border-white/10 prose-blockquote:text-white/70 prose-blockquote:border-white/20 prose-ol:my-2 prose-ul:my-2 prose-li:my-0.5">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ ...props }) => (
            <a {...props} className="text-indigo-300 hover:text-indigo-200 underline" target="_blank" rel="noreferrer" />
          ),
          code: ({ inline, className, children, ...props }) => {
            if (inline) {
              return (
                <code className="bg-black/30 border border-white/10 rounded px-1 py-0.5" {...props}>
                  {children}
                </code>
              )
            }
            return (
              <pre className="bg-black/30 border border-white/10 rounded-lg overflow-x-auto p-3">
                <code className={className}>{children}</code>
              </pre>
            )
          },
          table: ({ ...props }) => (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse" {...props} />
            </div>
          ),
          th: ({ ...props }) => (
            <th className="border-b border-white/10 px-3 py-2 font-semibold" {...props} />
          ),
          td: ({ ...props }) => (
            <td className="border-b border-white/5 px-3 py-2 align-top" {...props} />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export default MarkdownMessage
