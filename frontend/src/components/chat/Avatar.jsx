const Avatar = ({ role }) => {
  const isUser = role === 'user'
  return (
    <div
      className={`h-8 w-8 shrink-0 rounded-full grid place-items-center text-xs font-semibold ${
        isUser
          ? 'bg-indigo-500/20 text-indigo-300 ring-1 ring-indigo-400/30'
          : 'bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-400/30'
      }`}
      aria-hidden
    >
      {isUser ? 'U' : 'D'}
    </div>
  )
}

export default Avatar
