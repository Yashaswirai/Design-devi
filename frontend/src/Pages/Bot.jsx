import React, { useEffect, useMemo, useRef, useState } from 'react'
import { useChat } from '../hooks/socket'
import ChatHeader from '../components/chat/ChatHeader'
import MessageList from '../components/chat/MessageList'
import Composer from '../components/chat/Composer'
import { BackgroundBeamsWithCollision } from '../constants/BackgroundBeamsWithCollision'
// Page component composing all parts
const Bot = () => {
	const { messages, sendMessage, clearMessages, isConnected, isTyping: botTyping, error } = useChat()
	const [input, setInput] = useState('')
	const listRef = useRef(null)
	const endRef = useRef(null)

	const canSend = useMemo(() => input.trim().length > 0 && isConnected, [input, isConnected])

	useEffect(() => {
		// Auto scroll to bottom on new messages
		endRef.current?.scrollIntoView({ behavior: 'smooth' })
	}, [messages, botTyping])

	const onSubmit = (e) => {
		e.preventDefault()
		const text = input.trim()
		if (!text) return
		sendMessage(text)
		setInput('')
	}

		return (
			<BackgroundBeamsWithCollision className="min-h-svh text-white">
				<div className="min-h-svh flex flex-col">
					<ChatHeader isConnected={isConnected} onClear={clearMessages} />

					<main className="flex-1">
						<MessageList
							messages={messages}
							botTyping={botTyping}
							listRef={listRef}
							endRef={endRef}
						/>
					</main>

					<Composer
						value={input}
						onChange={(e) => setInput(e.target.value)}
						onSubmit={onSubmit}
						canSend={canSend}
						isConnected={isConnected}
						error={error}
					/>
				</div>
			</BackgroundBeamsWithCollision>
		)
}

export default Bot
