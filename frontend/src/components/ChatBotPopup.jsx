import { useEffect, useRef, useState } from 'react'
import { sendChatMessage } from '../query/chatapiquery'

const chatStyles = `
.chat-bot__btn {
  pointer-events: auto;
  cursor: pointer;
  color: #fff;
  background: #1d204bcc;
  border: none;
  border-radius: 999px;
  backdrop-filter: blur(8px);
  align-items: center;
  gap: 8px;
  padding: 14px 24px;
  font-family: inherit;
  font-size: 15px;
  font-weight: 600;
  line-height: 1;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.25s ease;
  display: inline-flex;
  box-shadow: 0 8px 24px #00000040;
}

.chat-bot__btn:hover {
  color: #fff;
  background: #2d315f;
  transform: translateY(-2px);
  box-shadow: 0 10px 28px #00000059;
}

.chat-bot__btn-icon {
  flex-shrink: 0;
}

.chat-popup {
  z-index: 1200;
  pointer-events: auto;
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 20px;
  flex-direction: column;
  width: 360px;
  max-width: calc(100vw - 32px);
  height: 520px;
  max-height: calc(100vh - 120px);
  display: flex;
  position: fixed;
  bottom: 88px;
  right: 48px;
  overflow: hidden;
  box-shadow: 0 12px 48px #00000026;
}

.chat-popup__header {
  border-bottom: 1px solid #eee;
  flex-shrink: 0;
  justify-content: space-between;
  align-items: center;
  padding: 16px 18px;
  display: flex;
}

.chat-popup__brand {
  color: #1a1a1a;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 700;
  display: flex;
}

.chat-popup__brand-icon {
  color: #1a1a1a;
  flex-shrink: 0;
}

.chat-popup__actions {
  align-items: center;
  gap: 4px;
  display: flex;
}

.chat-popup__action-btn {
  cursor: pointer;
  color: #555;
  background: none;
  border: none;
  border-radius: 8px;
  justify-content: center;
  align-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  transition: background .15s;
  display: flex;
}

.chat-popup__action-btn:hover {
  background: #f0f0f0;
}

.chat-popup__messages {
  flex: 1;
  padding: 16px 18px;
  overflow-y: auto;
}

.chat-popup__joined {
  color: #999;
  text-align: center;
  margin-bottom: 20px;
  font-size: 12px;
}

.chat-popup__msg-group {
  margin-bottom: 16px;
}

.chat-popup__msg-group--bot {
  align-items: flex-start;
  gap: 8px;
  display: flex;
}

.chat-popup__avatar {
  color: #888;
  background: #f0f0f0;
  border-radius: 50%;
  flex-shrink: 0;
  justify-content: center;
  align-items: center;
  width: 28px;
  height: 28px;
  margin-top: 2px;
  display: flex;
}

.chat-popup__bot-bubbles {
  flex-direction: column;
  gap: 6px;
  max-width: 82%;
  display: flex;
}

.chat-popup__bubble {
  border-radius: 14px;
  padding: 10px 14px;
  font-size: 14px;
  line-height: 1.45;
}

.chat-popup__bubble--bot {
  color: #1a1a1a;
  background: #f0f0f0;
}

.chat-popup__bubble--user {
  color: #fff;
  background: #2a2a2a;
  margin-left: auto;
  max-width: 75%;
}

.chat-popup__meta {
  color: #999;
  margin-top: 4px;
  font-size: 11px;
}

.chat-popup__meta--bot {
  padding-left: 2px;
}

.chat-popup__meta--user {
  text-align: right;
}

.chat-popup__msg-group--user {
  flex-direction: column;
  align-items: flex-end;
  display: flex;
}

.chat-popup__input-wrap {
  border-top: 1px solid #eee;
  flex-shrink: 0;
  padding: 14px 16px 16px;
}

.chat-popup__input {
  color: #1a1a1a;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 999px;
  outline: none;
  width: 100%;
  padding: 12px 18px;
  font-family: inherit;
  font-size: 14px;
  transition: border-color .15s;
}

.chat-popup__input::placeholder {
  color: #aaa;
}

.chat-popup__input:focus {
  border-color: #bbb;
}

.chat-popup__input:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.chat-popup__bubble--typing {
  color: #888;
  font-style: italic;
}

@media (width <= 568px) {
  .chat-bot__btn {
    padding: 12px 18px;
    font-size: 13px;
  }

  .chat-popup {
    bottom: 76px;
    right: 32px;
    width: calc(100vw - 32px);
    height: min(520px, calc(100vh - 100px));
  }
}
`

function ContactIcon() {
  return (
    <svg
      className="chat-bot__btn-icon"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function ChatIcon() {
  return (
    <svg className="chat-popup__brand-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <circle cx="12" cy="5" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="12" cy="19" r="1.5" />
    </svg>
  )
}

function ChevronDownIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  )
}

function BotAvatarIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <line x1="19" y1="8" x2="19" y2="14" />
      <line x1="22" y1="11" x2="16" y2="11" />
    </svg>
  )
}

function formatTime(date) {
  return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
}

const INITIAL_BOT_MESSAGES = [
  'Hi. Welcome to CoreBTR. How can we help you?',
]

export default function ChatBotPopup() {
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    { id: 1, role: 'user', text: 'General Enquiry', time: new Date() },
  ])
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setIsOpen(false)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [isOpen, messages, isLoading])

  const handleSend = async (event) => {
    event.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || isLoading) return

    const userMessage = { id: Date.now(), role: 'user', text: trimmed, time: new Date() }
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const reply = await sendChatMessage(trimmed)
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'bot', text: reply, time: new Date() },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          role: 'bot',
          text: 'Sorry, something went wrong. Please try again.',
          time: new Date(),
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  const botTime = formatTime(new Date())

  return (
    <>
      <style>{chatStyles}</style>
      <button
        type="button"
        className="chat-bot__btn"
        aria-label="Ask me anything"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        <ContactIcon />
        Ask me anything
      </button>

      {isOpen && (
        <div
          className="chat-popup"
          role="dialog"
          aria-modal="false"
          aria-label="CoreBTR chat"
        >
          <header className="chat-popup__header">
            <div className="chat-popup__brand">
              <ChatIcon />
              <span>CoreBTR</span>
            </div>
            <div className="chat-popup__actions">
              <button type="button" className="chat-popup__action-btn" aria-label="More options">
                <MenuIcon />
              </button>
              <button
                type="button"
                className="chat-popup__action-btn"
                aria-label="Minimize chat"
                onClick={() => setIsOpen(false)}
              >
                <ChevronDownIcon />
              </button>
            </div>
          </header>

          <div className="chat-popup__messages">
            <p className="chat-popup__joined">CoreBTR joined 7 min ago</p>

            <div className="chat-popup__msg-group chat-popup__msg-group--bot">
              <div className="chat-popup__avatar">
                <BotAvatarIcon />
              </div>
              <div>
                <div className="chat-popup__bot-bubbles">
                  {INITIAL_BOT_MESSAGES.map((text) => (
                    <div key={text} className="chat-popup__bubble chat-popup__bubble--bot">
                      {text}
                    </div>
                  ))}
                </div>
                <p className="chat-popup__meta chat-popup__meta--bot">CoreBTR · {botTime}</p>
              </div>
            </div>

            {messages.map((msg) =>
              msg.role === 'user' ? (
                <div key={msg.id} className="chat-popup__msg-group chat-popup__msg-group--user">
                  <div className="chat-popup__bubble chat-popup__bubble--user">{msg.text}</div>
                  <p className="chat-popup__meta chat-popup__meta--user">Sent · {formatTime(msg.time)}</p>
                </div>
              ) : (
                <div key={msg.id} className="chat-popup__msg-group chat-popup__msg-group--bot">
                  <div className="chat-popup__avatar">
                    <BotAvatarIcon />
                  </div>
                  <div>
                    <div className="chat-popup__bot-bubbles">
                      <div className="chat-popup__bubble chat-popup__bubble--bot">{msg.text}</div>
                    </div>
                    <p className="chat-popup__meta chat-popup__meta--bot">CoreBTR · {formatTime(msg.time)}</p>
                  </div>
                </div>
              ),
            )}

            {isLoading && (
              <div className="chat-popup__msg-group chat-popup__msg-group--bot">
                <div className="chat-popup__avatar">
                  <BotAvatarIcon />
                </div>
                <div>
                  <div className="chat-popup__bot-bubbles">
                    <div className="chat-popup__bubble chat-popup__bubble--bot chat-popup__bubble--typing">
                      Typing...
                    </div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-popup__input-wrap" onSubmit={handleSend}>
            <input
              type="text"
              className="chat-popup__input"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              disabled={isLoading}
              aria-label="Type your message"
            />
          </form>
        </div>
      )}
    </>
  )
}
