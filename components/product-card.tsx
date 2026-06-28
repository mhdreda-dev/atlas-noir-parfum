"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import dynamic from "next/dynamic"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatPrice, getWhatsAppLink } from "@/lib/constants"
import { BRAND_IMAGE, getSafeProductImage } from "@/lib/local-images"
import { PRODUCT_GENDER_LABELS, type ProductGender } from "@/lib/product-gender"
import { motion, useReducedMotion } from "framer-motion"
import { Eye, GitCompareArrows, Heart, MessageCircle, Sparkles, Trophy } from "lucide-react"

const ProductQuickView = dynamic(
  () => import("@/components/product-quick-view").then((module) => module.ProductQuickView),
  { ssr: false },
)

interface ProductCardProps {
  id: number
  name: string
  price: number
  image_url: string
  stock_quantity: number
  gender: ProductGender
}

export function ProductCard({ id, name, price, image_url, stock_quantity, gender }: ProductCardProps) {
  const isSoldOut = stock_quantity === 0
  const whatsappMessage = `Bonjour Atlas Noir Parfum, je souhaite commander ${name} à ${formatPrice(price)}. Pouvez-vous confirmer sa disponibilité et la livraison au Maroc ?`
  const whatsappLink = getWhatsAppLink(whatsappMessage)
  const reduceMotion = useReducedMotion()
  const productImage = getSafeProductImage(image_url)
  const isBestSeller = id % 2 === 0
  const isNewArrival = !isBestSeller
  const [canHoverImage, setCanHoverImage] = useState(false)
  const [quickViewOpen, setQuickViewOpen] = useState(false)
  const [isFavorite, setIsFavorite] = useState(false)
  const [isCompared, setIsCompared] = useState(false)
  const [galleryFrame, setGalleryFrame] = useState(0)

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 640px) and (hover: hover) and (pointer: fine)")
    const updateHoverState = () => setCanHoverImage(mediaQuery.matches)

    updateHoverState()
    mediaQuery.addEventListener("change", updateHoverState)

    return () => mediaQuery.removeEventListener("change", updateHoverState)
  }, [])

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem("atlas-favorites") || "[]") as number[]
    const compared = JSON.parse(localStorage.getItem("atlas-compare") || "[]") as number[]
    setIsFavorite(favorites.includes(id))
    setIsCompared(compared.includes(id))
  }, [id])

  const toggleStoredProduct = (key: "atlas-favorites" | "atlas-compare", active: boolean) => {
    const current = JSON.parse(localStorage.getItem(key) || "[]") as number[]
    const next = active ? current.filter((productId) => productId !== id) : Array.from(new Set([...current, id])).slice(-4)
    localStorage.setItem(key, JSON.stringify(next))
    return !active
  }

  return (
    <>
    <motion.div
      className="group luxury-glass flex h-full flex-col overflow-hidden rounded-xl transition duration-300 hover:border-primary/55 hover:shadow-[0_24px_70px_rgba(140,113,64,0.22)]"
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      whileHover={reduceMotion ? undefined : { y: -8 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Image Container */}
      <div
        data-product-media
        className="relative aspect-[4/5] overflow-hidden bg-[#E8DCCB] sm:max-h-[26rem] sm:bg-[linear-gradient(145deg,#fffdf9,#e8dccb)]"
      >
        <motion.img
          src={productImage}
          alt={`${name} - Atlas Noir Parfum`}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-center transition duration-700 sm:group-hover:scale-[1.04]"
          style={{ objectPosition: canHoverImage ? ["50% 50%", "46% 48%", "54% 52%"][galleryFrame] : "50% 50%" }}
          onMouseEnter={() => {
            if (canHoverImage) setGalleryFrame((frame) => (frame + 1) % 3)
          }}
          onError={(event) => {
            event.currentTarget.src = BRAND_IMAGE
          }}
          whileHover={reduceMotion || !canHoverImage ? undefined : { scale: 1.08 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
        <div className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-foreground/25 to-transparent" />
        <div className="absolute left-2 top-2 flex flex-col items-start gap-1.5 sm:left-3 sm:top-3">
          <Badge className="inline-flex min-h-7 min-w-[6.75rem] justify-center border border-[#C8A96B]/40 bg-[#2A2A2A]/92 px-2 text-[0.65rem] text-[#F4D48C] shadow-lg backdrop-blur-md sm:min-h-0 sm:min-w-0 sm:px-2.5 sm:text-xs">
            {isBestSeller ? <Trophy className="mr-1 h-3 w-3" /> : <Sparkles className="mr-1 h-3 w-3" />}
            {isBestSeller ? "Best Seller" : "Nouveauté"}
          </Badge>
          {!isSoldOut && (
            <Badge className="inline-flex min-h-7 min-w-[6.75rem] justify-center border border-primary/30 bg-white/88 px-2 text-[0.65rem] text-primary backdrop-blur-md sm:min-h-0 sm:min-w-0 sm:px-2.5 sm:text-xs">
              Disponible
            </Badge>
          )}
        </div>
        <Badge className="absolute right-2 top-2 inline-flex min-h-7 min-w-[4.75rem] justify-center border border-primary/30 bg-white/82 px-2 text-[0.65rem] text-primary backdrop-blur-md sm:right-3 sm:top-3 sm:min-h-0 sm:min-w-0 sm:px-2.5 sm:text-xs">
          {PRODUCT_GENDER_LABELS[gender]}
        </Badge>
        <div className="absolute bottom-3 left-3 flex gap-2">
          <button
            type="button"
            onClick={() => setIsFavorite(toggleStoredProduct("atlas-favorites", isFavorite))}
            aria-label={isFavorite ? `Retirer ${name} des favoris` : `Ajouter ${name} aux favoris`}
            aria-pressed={isFavorite}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/88 text-[#2A2A2A] shadow-lg backdrop-blur-md hover:text-primary"
          >
            <Heart className={`h-4 w-4 ${isFavorite ? "fill-primary text-primary" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setIsCompared(toggleStoredProduct("atlas-compare", isCompared))}
            aria-label={isCompared ? `Retirer ${name} du comparateur` : `Comparer ${name}`}
            aria-pressed={isCompared}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/70 bg-white/88 text-[#2A2A2A] shadow-lg backdrop-blur-md hover:text-primary"
          >
            <GitCompareArrows className={`h-4 w-4 ${isCompared ? "text-primary" : ""}`} />
          </button>
        </div>
        <div className="absolute bottom-3 right-3 hidden rounded-full border border-primary/20 bg-white/82 px-3 py-1 text-xs text-foreground/80 opacity-0 backdrop-blur-md transition duration-300 group-hover:opacity-100 sm:block">
          Voir détails
        </div>
        {isSoldOut && (
          <div className="absolute inset-0 flex items-center justify-center bg-white/70 backdrop-blur-sm">
            <Badge variant="destructive" className="px-4 py-2 text-base">
              Rupture
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div data-product-content className="flex flex-1 flex-col space-y-3 p-4 sm:space-y-4 sm:p-5">
        <div>
          <h3 className="mb-2 line-clamp-2 min-h-[2.6rem] text-lg font-semibold leading-snug text-foreground sm:text-xl">
            {name}
          </h3>
          <p className="text-xl font-semibold text-primary sm:text-2xl">{formatPrice(price)}</p>
        </div>

        {/* Stock Status */}
        {isSoldOut ? (
          <div className="text-sm text-foreground/60">
            <span className="font-medium text-destructive">Indisponible pour le moment</span>
          </div>
        ) : (
          <div className="text-sm text-foreground/62">Commande directe via WhatsApp</div>
        )}

        {/* Actions */}
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => setQuickViewOpen(true)}
          className="min-h-10 w-full border border-primary/15 bg-primary/5 hover:bg-primary/10"
        >
          <Eye className="h-4 w-4" />
          Aperçu rapide
        </Button>
        <div className="mt-auto grid gap-2 sm:grid-cols-2">
          <Button asChild variant="outline" size="sm" className="min-h-11 bg-white/72 hover:bg-secondary/70">
            <Link href={`/product/${id}`} className="gap-2" aria-label={`Voir les détails de ${name}`}>
              <Eye className="h-4 w-4" />
              Détails
            </Link>
          </Button>
          {!isSoldOut && (
            <Button asChild size="sm" className="min-h-11 bg-primary text-primary-foreground hover:bg-accent" disabled={isSoldOut}>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="gap-2"
                aria-label={`Commander ${name} sur WhatsApp`}
              >
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </a>
            </Button>
          )}
          {isSoldOut && (
            <Button size="sm" className="min-h-11" disabled>
              Indisponible
            </Button>
          )}
        </div>
      </div>
    </motion.div>
    <ProductQuickView
      open={quickViewOpen}
      onOpenChange={setQuickViewOpen}
      product={{ id, name, price, image_url, stock_quantity, gender }}
    />
    </>
  )
}
