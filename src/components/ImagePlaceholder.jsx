// Soft gradient "mesh" backgrounds so placeholders look intentional until real images go in
const meshes = [
  'radial-gradient(at 20% 20%, rgb(125 211 224 / 0.35), transparent 55%), radial-gradient(at 80% 80%, rgb(184 164 240 / 0.35), transparent 55%)',
  'radial-gradient(at 80% 20%, rgb(184 164 240 / 0.4), transparent 55%), radial-gradient(at 20% 90%, rgb(59 91 219 / 0.35), transparent 55%)',
  'radial-gradient(at 30% 80%, rgb(125 211 224 / 0.35), transparent 55%), radial-gradient(at 75% 25%, rgb(59 91 219 / 0.35), transparent 55%)',
  'radial-gradient(at 50% 0%, rgb(184 164 240 / 0.35), transparent 60%), radial-gradient(at 50% 100%, rgb(125 211 224 / 0.3), transparent 60%)',
]

// Shows the image if one is set, otherwise a gradient placeholder.
export default function ImagePlaceholder({ src, alt, label, variant = 0, className = '' }) {
  if (src) {
    return <img src={src} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`flex h-full w-full items-center justify-center bg-surface ${className}`}
      style={{ backgroundImage: meshes[variant % meshes.length] }}
    >
      <span className="rounded-full border border-white/15 bg-abyss/40 px-4 py-1.5 text-[11px] tracking-[0.2em] text-ink/80 uppercase backdrop-blur">
        {label}
      </span>
    </div>
  )
}
