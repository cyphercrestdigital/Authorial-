'use client'

import { useEffect, useRef, useState } from 'react'
import { Heart, Send } from 'lucide-react'

const seed = [
  { user: 'maya_reads', text: 'this chapter gave me chills 😭' },
  { user: 'bookish.tom', text: 'where can I preorder?!' },
  { user: 'leonora', text: 'your voice is so calming' },
  { user: 'theo.k', text: 'joining from Tokyo 🇯🇵' },
  { user: 'paperback', text: 'the imagery here is unreal' },
  { user: 'sana.writes', text: 'please read the second part!!' },
  { user: 'q_in_lagos', text: 'so proud of you 👏' },
  { user: 'driftwood', text: 'adding this to my TBR right now' },
]

type Msg = { id: number; user: string; text: string }

export function LiveChat() {
  const [messages, setMessages] = useState<Msg[]>(
    seed.slice(0, 4).map((m, i) => ({ id: i, ...m })),
  )
  const [draft, setDraft] = useState('')
  const idRef = useRef(4)
  const endRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      const m = seed[Math.floor(Math.random() * seed.length)]
      setMessages((prev) => {
        const next = [...prev, { id: idRef.current++, ...m }]
        return next.slice(-30)
      })
    }, 2600)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const onSend = (e: React.FormEvent) => {
    e.preventDefault()
    if (!draft.trim()) return
    setMessages((prev) =>
      [...prev, { id: idRef.current++, user: 'you', text: draft.trim() }].slice(-30),
    )
    setDraft('')
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-border bg-card">
      <div className="border-b border-border px-4 py-3">
        <h3 className="font-heading text-base font-semibold text-foreground">
          Live chat
        </h3>
        <p className="text-xs text-muted-foreground">Be kind. Talk books.</p>
      </div>
      <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((m) => (
          <div key={m.id} className="text-sm leading-snug">
            <span
              className={
                m.user === 'you'
                  ? 'font-medium text-primary'
                  : 'font-medium text-foreground'
              }
            >
              {m.user}
            </span>{' '}
            <span className="text-muted-foreground">{m.text}</span>
          </div>
        ))}
        <div ref={endRef} />
      </div>
      <form onSubmit={onSend} className="flex items-center gap-2 border-t border-border p-3">
        <button
          type="button"
          aria-label="Send a heart"
          className="flex size-9 shrink-0 items-center justify-center rounded-full text-live transition-colors hover:bg-muted"
        >
          <Heart className="size-5 fill-live" />
        </button>
        <input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Say something nice…"
          aria-label="Chat message"
          className="min-w-0 flex-1 rounded-full border border-border bg-background px-4 py-2 text-sm outline-none placeholder:text-muted-foreground focus:border-primary"
        />
        <button
          type="submit"
          aria-label="Send message"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
        >
          <Send className="size-4" />
        </button>
      </form>
    </div>
  )
}
