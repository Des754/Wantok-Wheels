'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

export function VehicleGallery({ photos, title }: { photos: string[]; title: string }) {
  const [index, setIndex] = useState(0)
  const [open, setOpen] = useState(false)
  const touchX = useRef<number | null>(null)
  const n = photos.length

  const go = useCallback((d: number) => setIndex((i) => (i + d + n) % n), [n])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, go])

  if (n === 0) {
    return (
      <div className="w-full aspect-[4/3] bg-muted flex items-center justify-center text-muted-foreground rounded-lg">
        Photos coming soon
      </div>
    )
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
    touchX.current = null
  }

  const arrow =
    'absolute top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-black/60 text-white text-xl flex items-center justify-center hover:bg-black/80'

  return (
    <div className="grid gap-3">
      <div
        className="relative w-full aspect-[4/3] bg-muted rounded-lg overflow-hidden"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={photos[index]}
          alt={`${title} photo ${index + 1}`}
          className="w-full h-full object-cover cursor-zoom-in"
          onClick={() => setOpen(true)}
        />
        {n > 1 && (
          <>
            <button type="button" aria-label="Previous photo" className={`${arrow} left-3`} onClick={() => go(-1)}>
              ‹
            </button>
            <button type="button" aria-label="Next photo" className={`${arrow} right-3`} onClick={() => go(1)}>
              ›
            </button>
          </>
        )}
        <span className="absolute bottom-3 right-3 rounded bg-black/60 px-2 py-1 text-xs text-white">
          {index + 1} / {n}
        </span>
      </div>

      {n > 1 && (
        <div className="flex gap-2 overflow-x-auto pb-1">
          {photos.map((src, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show photo ${i + 1}`}
              onClick={() => setIndex(i)}
              className={`shrink-0 rounded overflow-hidden border-2 ${i === index ? 'border-primary' : 'border-transparent'}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt="" className="h-16 w-24 object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={() => setOpen(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={photos[index]}
            alt={`${title} photo ${index + 1}`}
            className="max-h-full max-w-full object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label="Close"
            className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/20 text-white text-2xl"
            onClick={() => setOpen(false)}
          >
            ×
          </button>
          {n > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                className={`${arrow} left-4`}
                onClick={(e) => {
                  e.stopPropagation()
                  go(-1)
                }}
              >
                ‹
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className={`${arrow} right-4`}
                onClick={(e) => {
                  e.stopPropagation()
                  go(1)
                }}
              >
                ›
              </button>
            </>
          )}
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white text-sm">
            {index + 1} / {n}
          </span>
        </div>
      )}
    </div>
  )
}
