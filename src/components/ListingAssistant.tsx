'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'

type Result = {
  price: number | null
  type: string | null
  cc: number | null
  seats: number | null
  body: string | null
  year: number | null
  steer: string | null
  note: string
  missing: string[]
  error?: string
}

const isUrl = (s: string) => /^https?:\/\/\S+$/i.test(s.trim())

export function ListingAssistant() {
  const router = useRouter()
  const [text, setText] = useState('')
  const [file, setFile] = useState<File | null>(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    const value = text.trim()
    if (!value && !file) {
      setError('Paste a link or the listing text, or upload a screenshot or PDF.')
      return
    }
    setBusy(true)
    try {
      const fd = new FormData()
      if (value) fd.append(isUrl(value) ? 'url' : 'text', value)
      if (file) fd.append('file', file)
      const res = await fetch('/listing-extract', { method: 'POST', body: fd })
      const data = (await res.json()) as Result
      if (!res.ok) {
        setError(data.error || 'We could not read that listing. Please enter the details below.')
        return
      }
      const q = new URLSearchParams()
      if (isUrl(value)) q.set('link', value.trim())
      if (data.type) q.set('type', data.type)
      if (data.price) q.set('price', String(data.price))
      if (data.cc) q.set('cc', String(data.cc))
      if (data.seats) q.set('seats', String(data.seats))
      if (data.body) q.set('body', data.body)
      if (data.year) q.set('year', String(data.year))
      if (data.steer) q.set('steer', data.steer)
      q.set('ai', '1')
      const missing = [...data.missing]
      if (data.note) missing.unshift(data.note)
      if (missing.length) q.set('missing', missing.join(','))
      router.push(`/calculator?${q.toString()}`)
    } catch {
      setError('Something went wrong. Please enter the details below.')
    } finally {
      setBusy(false)
    }
  }

  const field = 'border border-border rounded-md px-3 py-2 w-full bg-background'

  return (
    <form onSubmit={submit} className="grid gap-3 border border-border rounded-lg p-5 bg-card mb-6">
      <h2 className="font-semibold">Let us read the listing for you</h2>
      <p className="text-sm text-muted-foreground">
        Paste the link or the listing text, or upload a screenshot or PDF from the seller. We fill in
        the form below, and you check the figures. Some sites block automatic reading, so a
        screenshot always works.
      </p>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={3}
        placeholder="https://... or paste the listing text here"
        className={field}
      />
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,application/pdf"
        onChange={(e) => setFile(e.target.files?.[0] ?? null)}
        className="text-sm"
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={busy}
        className="rounded-md bg-primary text-primary-foreground px-4 py-2 font-medium disabled:opacity-60"
      >
        {busy ? 'Reading the listing...' : 'Read the listing and calculate'}
      </button>
      <p className="text-xs text-muted-foreground">
        We use your upload only to read the listing and do not keep it.
      </p>
    </form>
  )
}