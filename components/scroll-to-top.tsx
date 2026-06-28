"use client"

import { useEffect, useRef, useState } from "react"
import { ArrowUp } from "lucide-react"

export function ScrollToTop() {
  const [visible, setVisible] = useState(false)
  const [overProductCard, setOverProductCard] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    let animationFrame = 0

    const updateVisibility = () => {
      window.cancelAnimationFrame(animationFrame)
      animationFrame = window.requestAnimationFrame(() => {
        setVisible(window.scrollY > 640)

        const buttonRect = buttonRef.current?.getBoundingClientRect()
        const productSurfaces = document.querySelectorAll<HTMLElement>("[data-product-media], [data-product-content]")
        const intersectsProduct = Boolean(
          buttonRect
          && Array.from(productSurfaces).some((surface) => {
            const surfaceRect = surface.getBoundingClientRect()
            return !(
              buttonRect.right <= surfaceRect.left
              || buttonRect.left >= surfaceRect.right
              || buttonRect.bottom <= surfaceRect.top
              || buttonRect.top >= surfaceRect.bottom
            )
          }),
        )

        setOverProductCard(intersectsProduct)
      })
    }

    updateVisibility()
    window.addEventListener("scroll", updateVisibility, { passive: true })
    window.addEventListener("resize", updateVisibility)
    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener("scroll", updateVisibility)
      window.removeEventListener("resize", updateVisibility)
    }
  }, [])

  const isShown = visible && !overProductCard

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Retour en haut"
      aria-hidden={!isShown}
      tabIndex={isShown ? 0 : -1}
      data-scroll-to-top
      className={`fixed bottom-[calc(8rem+env(safe-area-inset-bottom))] right-3 z-30 grid h-11 w-11 place-items-center rounded-full border border-primary/35 bg-[#2A2A2A] text-white shadow-xl shadow-black/20 transition duration-200 hover:-translate-y-1 hover:bg-primary hover:text-[#2A2A2A] md:bottom-6 md:right-6 ${
        isShown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
      }`}
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  )
}
