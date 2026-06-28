"use client"

import Link from "next/link"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { MessageCircle, ShoppingBag } from "lucide-react"
import { formatPrice, getWhatsAppLink } from "@/lib/constants"
import { getSafeProductImage } from "@/lib/local-images"
import { PRODUCT_GENDER_LABELS, type ProductGender } from "@/lib/product-gender"

type QuickViewProduct = {
  id: number
  name: string
  price: number
  image_url: string
  stock_quantity: number
  gender: ProductGender
}

export function ProductQuickView({
  open,
  onOpenChange,
  product,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  product: QuickViewProduct
}) {
  const whatsappLink = getWhatsAppLink(
    `Bonjour Atlas Noir Parfum, je souhaite commander ${product.name} à ${formatPrice(product.price)}.`,
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-primary/25 bg-[#FAF7F2]/96 p-4 backdrop-blur-2xl sm:max-w-3xl sm:p-6">
        <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr] md:items-center">
          <div className="aspect-[4/5] overflow-hidden rounded-xl border border-primary/20 bg-white/70">
            <img
              src={getSafeProductImage(product.image_url)}
              alt={product.name}
              className="h-full w-full object-contain"
              decoding="async"
            />
          </div>
          <div>
            <DialogHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Aperçu rapide</p>
              <DialogTitle className="text-left text-3xl">{product.name}</DialogTitle>
              <DialogDescription className="text-left">
                {PRODUCT_GENDER_LABELS[product.gender]} · Parfum 10k sélectionné avec soin.
              </DialogDescription>
            </DialogHeader>
            <p className="mt-5 text-3xl font-semibold text-primary">{formatPrice(product.price)}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <Button asChild className="min-h-11 bg-[#25D366] text-white hover:bg-[#1fb457]">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Commander
                </a>
              </Button>
              <Button asChild variant="outline" className="min-h-11">
                <Link href={`/product/${product.id}`}>
                  <ShoppingBag className="h-4 w-4" />
                  Voir la fiche
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
