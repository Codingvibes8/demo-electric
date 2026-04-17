'use client'

export function HeroScrollButton() {
  return (
    <button
      onClick={() => document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })}
      className="flex items-center justify-center gap-2 w-full sm:w-auto bg-white/10 backdrop-blur-md border border-white/20 text-white px-8 py-4 md:px-10 md:py-5 rounded-xl font-bold text-lg md:text-xl hover:bg-white/20 transition-all shadow-lg active:scale-95"
    >
      Our Services
    </button>
  )
}
