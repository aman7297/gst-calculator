// Accessible tooltip trigger: a focusable "i" button describes the field
// via aria-describedby, and the bubble shows on hover OR keyboard focus
// (group-focus-within) — not hover-only — so keyboard and screen-reader
// users get the same information as mouse users.
export default function Tooltip({ id, text }) {
  return (
    <span className="group relative inline-flex">
      <button
        type="button"
        aria-describedby={id}
        className="flex h-[15px] w-[15px] items-center justify-center rounded-full border border-white/30 text-[10px] text-white/60 outline-none transition hover:border-brand-cyan hover:text-brand-cyan focus-visible:ring-2 focus-visible:ring-brand-cyan"
      >
        i
      </button>
      <span
        role="tooltip"
        id={id}
        className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-3 w-56 -translate-x-1/4 scale-95 rounded-xl border border-white/10 bg-navy/95 px-3.5 py-2.5 text-xs leading-snug text-white opacity-0 shadow-2xl shadow-black/50 backdrop-blur-xl transition duration-150 group-hover:scale-100 group-hover:opacity-100 group-focus-within:scale-100 group-focus-within:opacity-100"
      >
        {text}
        <span className="absolute left-6 top-full h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-r border-white/10 bg-navy/95" />
      </span>
    </span>
  )
}
