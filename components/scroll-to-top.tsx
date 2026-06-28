"use client"

import { useEffect, useState } from "react"
import { ArrowUp } from "lucide-react"

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const updateVisibility = () => setVisible(window.scrollY > 640)
    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    return () => window.removeEventListener("scroll", updateVisibility)
  }, [])

  if (!visible) return null

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Retour en haut"
      data-scroll-to-top
      className="fixed bottom-24 right-3 z-30 grid h-11 w-11 place-items-center rounded-full border border-primary/35 bg-[#2A2A2A] text-white shadow-xl shadow-black/20 transition hover:-translate-y-1 hover:bg-primary hover:text-[#2A2A2A] md:bottom-6 md:right-6"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
