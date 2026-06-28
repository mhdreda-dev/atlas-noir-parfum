import Link from "next/link"
import Image from "next/image"
import { BUSINESS_CONFIG } from "@/lib/constants"
import { Instagram, Mail, MessageCircle, Sparkles } from "lucide-react"
import { MotionReveal } from "@/components/luxury-motion"

export function Footer() {
  return (
    <footer className="overflow-x-hidden border-t border-border bg-white/72 pt-5 pb-[calc(7rem+env(safe-area-inset-bottom))] text-foreground backdrop-blur-xl sm:py-12 lg:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div data-mobile-footer className="mx-auto w-full max-w-sm rounded-2xl border border-[#C8A96B]/24 bg-white/86 p-4 text-center shadow-xl shadow-[#C8A96B]/12 backdrop-blur-xl sm:hidden">
          <div className="flex flex-col items-center justify-center gap-2">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#C8A96B]/35 bg-black shadow-sm">
              <Image
                src="/atlasnoirlogo.jpeg"
                alt="Logo Atlas Noir Parfum"
                fill
                sizes="40px"
                className="object-cover"
              />
            </span>
            <span className="text-center text-[0.74rem] font-semibold uppercase leading-none tracking-[0.14em] text-[#2A2A2A]">
              Atlas Noir Parfum
            </span>
          </div>

          <p className="mx-auto mt-2 max-w-[17rem] text-[0.7rem] leading-4 text-[#2A2A2A]/78">
            Parfums 10k et senteurs premium pour homme, femme et unisexe.
          </p>

          <a
            href={`https://wa.me/${BUSINESS_CONFIG.WHATSAPP_NUMBER}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-4 text-[0.68rem] font-bold uppercase tracking-[0.08em] text-[#123D24] shadow-lg shadow-[#25D366]/18"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp — Réponse rapide
          </a>

          <div className="mt-2 grid w-full grid-cols-2 gap-2">
            <a
              href={BUSINESS_CONFIG.INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-[#C8A96B]/28 bg-white/70 px-3 text-[0.65rem] font-semibold text-[#8C7140]"
            >
              <Instagram className="h-3.5 w-3.5" />
              Instagram
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full border border-[#C8A96B]/28 bg-white/70 px-3 text-[0.65rem] font-semibold text-[#8C7140]"
            >
              <Mail className="h-3.5 w-3.5" />
              Contact
            </Link>
          </div>

          <div className="my-3 h-px bg-[#C8A96B]/18" />

          <p className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-[#8C7140]">
            Livraison partout au Maroc
          </p>

          <div className="mt-2 flex flex-wrap justify-center gap-1.5">
            {["Homme", "Femme", "Unisexe"].map((item) => (
              <span
                key={item}
                className="rounded-full border border-[#C8A96B]/24 bg-[#FAF7F2]/90 px-2.5 py-0.5 text-[0.58rem] font-semibold text-[#5C4928]"
              >
                {item}
              </span>
            ))}
          </div>

          <p className="mt-3 text-[0.56rem] uppercase tracking-[0.08em] text-[#2A2A2A]/72">
            © Atlas Noir Parfum
          </p>
        </div>

        <div className="hidden sm:block">
        <MotionReveal className="mb-8 grid gap-4 border-b border-border pb-8 sm:mb-10 sm:gap-6 sm:pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="inline-flex max-w-full items-center gap-2 text-xs uppercase tracking-[0.16em] text-primary sm:text-sm sm:tracking-[0.28em]">
              <Sparkles className="h-4 w-4" />
              Parfums 10k · Senteurs premium
            </p>
            <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight sm:mt-4 sm:text-5xl">
              Atlas Noir Parfum, l'élégance au meilleur rapport qualité-prix.
            </h2>
          </div>
          <p className="max-w-2xl text-sm text-foreground/60 lg:text-right">
            Des senteurs sélectionnées avec soin, des prix en DH et une commande simple via WhatsApp.
          </p>
        </MotionReveal>

        <div className="mb-8 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {/* Brand */}
          <div>
            <div className="mb-4 flex min-w-0 items-center gap-3">
              <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-primary/35 bg-black shadow-sm">
                <Image
                  src="/atlasnoirlogo.jpeg"
                  alt="Logo Atlas Noir Parfum"
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </span>
              <h3 className="min-w-0 text-2xl font-semibold leading-tight text-foreground">{BUSINESS_CONFIG.BRAND_NAME}</h3>
            </div>
            <p className="text-sm text-foreground/70">
              {BUSINESS_CONFIG.TAGLINE}, sélectionnés avec soin pour accompagner votre quotidien.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:mb-4 sm:tracking-[0.28em]">Explorer</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <Link href="/" className="hover:text-primary">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/collection" className="hover:text-primary">
                  Collection
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:mb-4 sm:tracking-[0.28em]">Boutique</h4>
            <ul className="space-y-2 text-sm text-foreground/70">
              <li>
                <Link href="/collection" className="hover:text-primary">
                  Parfums homme
                </Link>
              </li>
              <li>
                <Link href="/collection" className="hover:text-primary">
                  Parfums femme
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary">
                  Support boutique
                </Link>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-primary sm:mb-4 sm:tracking-[0.28em]">Contact</h4>
            <p className="mb-3 text-sm text-foreground/70">Besoin d'un conseil parfum ? Notre boutique vous accompagne.</p>
            <div className="space-y-3 text-sm">
              <p>
                <a 
                  href={`https://wa.me/${BUSINESS_CONFIG.WHATSAPP_NUMBER}`}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 max-w-full items-center gap-2 break-all rounded-md border border-primary/15 bg-white/50 px-3 py-2 text-foreground/70 hover:text-primary"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp: {BUSINESS_CONFIG.WHATSAPP_DISPLAY}
                </a>
              </p>
              <p>
                <a 
                  href={BUSINESS_CONFIG.INSTAGRAM_URL}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex min-h-10 max-w-full items-center gap-2 break-all rounded-md border border-primary/15 bg-white/50 px-3 py-2 text-foreground/70 hover:text-primary"
                >
                  <Instagram className="h-4 w-4" /> Instagram: @{BUSINESS_CONFIG.INSTAGRAM_HANDLE}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-6 text-center text-[0.68rem] uppercase tracking-[0.14em] text-foreground/45 sm:pt-8 sm:text-xs sm:tracking-[0.22em]">
          <p>&copy; 2026 {BUSINESS_CONFIG.BRAND_NAME} - parfums 10k et senteurs premium. Tous droits réservés.</p>
        </div>
        </div>
      </div>
    </footer>
  )
}
