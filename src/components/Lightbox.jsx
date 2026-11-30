import { useEffect, useRef } from 'react'
import { useLang } from '../i18n'
import { ArrowRightIcon, CloseIcon } from './Icons'

// Full-size image viewer on the native <dialog>. Esc closes; arrow keys move between images.
// images: [{ src, alt }]   index: number | null (null = closed)
export default function Lightbox({ images, index, onChange, onClose }) {
  const ref = useRef(null)
  const { t } = useLang()
  const open = index !== null && index !== undefined
  const many = images.length > 1

  useEffect(() => {
    const d = ref.current
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  const go = (step) => onChange((index + step + images.length) % images.length)

  const onKeyDown = (e) => {
    if (!many) return
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  const current = open ? images[index] : null
  const navBtn =
    'flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-abyss/70 text-ink backdrop-blur transition-colors hover:bg-ink hover:text-abyss'

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={onKeyDown}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-label={current?.alt ?? t.lightbox.viewer}
      className="m-auto max-h-[92vh] w-[min(1100px,92vw)] overflow-visible bg-transparent p-0 backdrop:bg-abyss/90 backdrop:backdrop-blur-sm"
    >
      {current && (
        <figure className="relative">
          <img src={current.src} alt={current.alt} className="mx-auto max-h-[80vh] w-auto max-w-full rounded-xl object-contain" />
          <figcaption className="mt-4 flex items-center justify-between gap-4 text-sm text-mist">
            <span>{current.alt}</span>
            {many && (
              <span className="shrink-0">
                {index + 1} / {images.length}
              </span>
            )}
          </figcaption>
          {many && (
            <div className="mt-4 flex justify-center gap-3">
              <button type="button" onClick={() => go(-1)} aria-label={t.lightbox.prev} className={navBtn}>
                <ArrowRightIcon width={18} height={18} className="rotate-180" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label={t.lightbox.next} className={navBtn}>
                <ArrowRightIcon width={18} height={18} />
              </button>
            </div>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label={t.lightbox.close}
            className="absolute -top-4 -right-4 flex h-10 w-10 items-center justify-center rounded-full bg-ink text-abyss transition-colors hover:bg-accent"
          >
            <CloseIcon width={18} height={18} />
          </button>
        </figure>
      )}
    </dialog>
  )
}
