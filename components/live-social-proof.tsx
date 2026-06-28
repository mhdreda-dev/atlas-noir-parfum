"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { CheckCircle2, Eye, ShoppingBag, Star } from "lucide-react"

export function LiveSocialProof() {
  const [showPurchase, setShowPurchase] = useState(false)
  const [visitors, setVisitors] = useState(38)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const showTimer = window.setTimeout(() => setShowPurchase(true), 4500)
    const hideTimer = window.setTimeout(() => setShowPurchase(false), 10500)
    const visitorTimer = window.setInterval(() => setVisitors((current) => (current >= 46 ? 38 : current + 1)), 9000)
    return () => {
      window.clearTimeout(showTimer)
      window.clearTimeout(hideTimer)
      window.clearInterval(visitorTimer)
    }
  }, [])

  return (
    <>
      <div className="border-y border-primary/15 bg-white/55 px-3 py-1.5 backdrop-blur-xl sm:px-4 sm:py-2">
        <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-center gap-3 overflow-hidden whitespace-nowrap text-[0.58rem] font-semibold uppercase tracking-[0.05em] text-foreground/65 sm:flex-wrap sm:gap-x-5 sm:gap-y-1 sm:text-xs sm:tracking-[0.08em]">
          <span className="inline-flex items-center gap-1.5"><Eye className="h-3.5 w-3.5 text-primary" /> {visitors} visiteurs en ligne</span>
          <span className="inline-flex items-center gap-1.5"><Star className="h-3.5 w-3.5 fill-primary text-primary" /> 98% de satisfaction</span>
          <span className="hidden items-center gap-1.5 sm:inline-flex"><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Commande confirmée sur WhatsApp</span>
        </div>
      </div>

      <AnimatePresence>
        {showPurchase && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={reduceMotion ? false : { opacity: 0, x: -24, y: 12 }}
            animate={reduceMotion ? undefined : { opacity: 1, x: 0, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, x: -18 }}
            data-live-purchase
            className="fixed bottom-24 left-3 z-40 max-w-[min(16rem,calc(100vw-5.5rem))] rounded-xl border border-primary/30 bg-[#2A2A2A]/95 p-3 text-white shadow-2xl shadow-black/25 backdrop-blur-xl sm:max-w-[21rem] md:bottom-6 md:left-6"
          >
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary/20 text-[#F4D48C]">
                <ShoppingBag className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold">Ahmed de Rabat vient de commander</p>
                <p className="text-xs text-white/70">Stronger With You · il y a quelques minutes</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
