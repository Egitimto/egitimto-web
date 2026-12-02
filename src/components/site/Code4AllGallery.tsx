'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import type { Locale } from '@/lib/supabase/types'
import { localize } from '@/lib/i18n/localize'

interface GalleryItem {
  src: string
  caption: string
}

export function Code4AllGallery({ items, locale }: { items: GalleryItem[]; locale: Locale }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  // null iken diyalog kapalıdır; büyük görsel yalnızca açıkken render edilir.
  const [index, setIndex] = useState<number | null>(null)
  const current = index === null ? null : items[index]

  function open(i: number) {
    setIndex(i)
    dialogRef.current?.showModal()
  }

  function step(delta: number) {
    setIndex((i) => (i === null ? i : (i + delta + items.length) % items.length))
  }

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((item, i) => (
          <li key={item.src}>
            <button
              type="button"
              onClick={() => open(i)}
              className="group block w-full text-left"
              aria-label={`${localize('Büyüt', 'Enlarge', locale)}: ${item.caption}`}
            >
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-neutral-100">
                <Image
                  src={item.src}
                  alt={item.caption}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </span>
              <span className="mt-2 block text-sm text-body-text">{item.caption}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialogRef.current?.close()}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1)
          if (e.key === 'ArrowLeft') step(-1)
        }}
        className="m-auto h-full max-h-none w-full max-w-none bg-black/95 p-4 sm:p-8"
      >
        {current && (
          <div className="pointer-events-none flex h-full flex-col items-center justify-center gap-3">
            <div className="pointer-events-auto relative h-[75vh] w-full max-w-5xl">
              <Image src={current.src} alt={current.caption} fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-contain" />
            </div>
            <p className="pointer-events-auto text-center text-base text-white">{current.caption}</p>
          </div>
        )}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label={localize('Kapat', 'Close', locale)}
          className="absolute top-4 right-4 rounded-full bg-white/15 p-2 text-white hover:bg-white/25"
        >
          <X className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label={localize('Önceki fotoğraf', 'Previous photo', locale)}
          className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 sm:left-4"
        >
          <ChevronLeft className="h-7 w-7" />
        </button>
        <button
          type="button"
          onClick={() => step(1)}
          aria-label={localize('Sonraki fotoğraf', 'Next photo', locale)}
          className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full bg-white/15 p-2 text-white hover:bg-white/25 sm:right-4"
        >
          <ChevronRight className="h-7 w-7" />
        </button>
      </dialog>
    </>
  )
}
