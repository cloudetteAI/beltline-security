import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from 'react'
import { askBruv, type BruvLink } from '../lib/bruvEngine'
import { BruvAvatar } from './BruvAvatar'

type ChatMessage = {
  id: string
  role: 'user' | 'bruv'
  text: string
  links?: BruvLink[]
}

const STARTERS = [
  'I got a sketchy text',
  'AI voice scam tips',
  'Which Beltline plan fits me?',
  'Drop a cyber fact',
] as const

const GREETING =
  "Hey, I'm Bruv. I can help with a sketchy text, an AI scam scare, or which Beltline Security option fits you."

function wait(ms: number) {
  return new Promise((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

export function BruvChat() {
  const panelId = useId()
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([
    { id: 'greet', role: 'bruv', text: GREETING },
  ])
  const listRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const launcherRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return
    inputRef.current?.focus()

    function onKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        launcherRef.current?.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, busy, open])

  async function send(text: string) {
    const message = text.trim()
    if (!message || busy) return

    setDraft('')
    setMessages((current) => [
      ...current,
      { id: `user-${Date.now()}`, role: 'user', text: message },
    ])
    setBusy(true)
    await wait(420)
    const reply = await askBruv(message)
    setMessages((current) => [
      ...current,
      { id: `bruv-${Date.now()}`, role: 'bruv', text: reply.text, links: reply.links },
    ])
    setBusy(false)
  }

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    void send(draft)
  }

  function onInputKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault()
      void send(draft)
    }
  }

  return (
    <div className="bruv-root">
      {open ? (
        <section className="bruv-panel" id={panelId} role="dialog" aria-modal="false" aria-labelledby="bruv-title">
          <header className="bruv-header">
            <div className="bruv-avatar">
              <BruvAvatar alt="" />
            </div>
            <div>
              <h2 id="bruv-title">Bruv</h2>
              <p>Beltline Security · Cyber &amp; AI Guide</p>
            </div>
            <button
              className="bruv-close"
              type="button"
              aria-label="Close Bruv"
              onClick={() => {
                setOpen(false)
                launcherRef.current?.focus()
              }}
            >
              ×
            </button>
          </header>
          <div className="bruv-log" ref={listRef} aria-live="polite">
            {messages.map((message) => (
              <article
                key={message.id}
                className={`bruv-bubble bruv-bubble-${message.role}`}
              >
                <p>{message.text}</p>
                {message.links?.length ? (
                  <div className="bruv-links">
                    {message.links.map((link) => (
                      <a key={link.href + link.label} href={link.href}>
                        {link.label}
                      </a>
                    ))}
                  </div>
                ) : null}
              </article>
            ))}
            {busy ? (
              <p className="bruv-typing" aria-label="Bruv is typing">
                <span />
                <span />
                <span />
              </p>
            ) : null}
          </div>
          {messages.length < 3 ? (
            <div className="bruv-starters">
              {STARTERS.map((starter) => (
                <button
                  key={starter}
                  className="bruv-chip"
                  type="button"
                  onClick={() => void send(starter)}
                >
                  {starter}
                </button>
              ))}
            </div>
          ) : null}
          <form className="bruv-form" onSubmit={onSubmit}>
            <label className="sr-only" htmlFor="bruv-input">
              Message Bruv
            </label>
            <input
              id="bruv-input"
              ref={inputRef}
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              onKeyDown={onInputKeyDown}
              placeholder="Ask about a text, AI scam, or a plan"
              autoComplete="off"
            />
            <button className="btn" type="submit" disabled={busy || !draft.trim()}>
              Send
            </button>
          </form>
        </section>
      ) : null}
      <button
        ref={launcherRef}
        className="bruv-launcher"
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="bruv-avatar">
          <BruvAvatar alt="" />
        </span>
        Ask Bruv
      </button>
    </div>
  )
}
