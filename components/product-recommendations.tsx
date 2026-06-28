"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { MessageCircle, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { formatPrice, getWhatsAppLink } from "@/lib/constants"
import { getSafeProductImage } from "@/lib/local-images"
import { type ProductGender, withProductGender } from "@/lib/product-gender"

type Product = {
  id: number
  name: string
  price: number
  stock_quantity: number
  image_url: string
  description?: string
  notes?: string
  gender: ProductGender
}

function CompactProduct({ product }: { product: Product }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="group flex min-w-0 items-center gap-3 rounded-xl border border-primary/20 bg-white/68 p-3 shadow-lg shadow-primary/5 transition hover:-translate-y-1 hover:border-primary/45 hover:shadow-primary/15"
    >
      <img
        src={getSafeProductImage(product.image_url)}
        alt={product.name}
        loading="lazy"
        decoding="async"
        className="h-20 w-16 shrink-0 rounded-lg bg-secondary/20 object-contain"
      />
      <div className="min-w-0">
        <h3 className="line-clamp-2 font-sans text-sm font-semibold">{product.name}</h3>
        <p className="mt-1 text-sm font-semibold text-primary">{formatPrice(product.price)}</p>
      </div>
    </Link>
  )
}

export function ProductRecommendations({ currentProduct }: { currentProduct: Product }) {
  const [products, setProducts] = useState<Product[]>([])
  const [recentIds, setRecentIds] = useState<number[]>([])

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("atlas-recent-products-v1") || "[]") as number[]
    const next = [currentProduct.id, ...stored.filter((id) => id !== currentProduct.id)].slice(0, 5)
    localStorage.setItem("atlas-recent-products-v1", JSON.stringify(next))
    setRecentIds(stored.filter((id) => id !== currentProduct.id))

    fetch("/api/products")
      .then((response) => response.json())
      .then((data) => setProducts(data.map(withProductGender)))
      .catch(() => setProducts([]))
  }, [currentProduct.id])

  const available = products.filter((product) => product.id !== currentProduct.id && product.stock_quantity > 0)
  const similar = available.filter((product) => product.gender === currentProduct.gender).slice(0, 3)
  const frequentlyBought = available.slice(0, 2)
  const recent = recentIds
    .map((id) => products.find((product) => product.id === id))
    .filter((product): product is Product => Boolean(product))
    .slice(0, 3)
  const bundleTotal = frequentlyBought.reduce((total, product) => total + product.price, currentProduct.price)
  const bundleNames = [currentProduct, ...frequentlyBought].map((product) => product.name).join(", ")
  const bundleLink = getWhatsAppLink(`Bonjour Atlas Noir Parfum, je souhaite commander cet ensemble : ${bundleNames}.`)

  return (
    <section className="mx-auto w-full max-w-7xl space-y-10 px-4 pb-28 sm:px-6 lg:px-8">
      {similar.length > 0 && (
        <div>
          <p className="luxury-badge">Dans le même univers</p>
          <h2 className="mt-3 text-2xl sm:text-3xl">Parfums similaires</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {similar.map((product) => <CompactProduct key={product.id} product={product} />)}
          </div>
        </div>
      )}

      {frequentlyBought.length > 0 && (
        <div className="luxury-glass rounded-xl p-5 sm:p-7">
          <p className="luxury-badge">Sélection complémentaire</p>
          <div className="mt-4 grid gap-5 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl">Fréquemment achetés ensemble</h2>
              <div className="mt-4 flex flex-wrap items-center gap-2 text-sm text-foreground/70">
                {[currentProduct, ...frequentlyBought].map((product, index) => (
                  <span key={product.id} className="inline-flex items-center gap-2">
                    {index > 0 && <Plus className="h-3.5 w-3.5 text-primary" />}
                    {product.name}
                  </span>
                ))}
              </div>
            </div>
            <div className="min-w-[14rem]">
              <p className="mb-3 text-center text-xl font-semibold text-primary">{formatPrice(bundleTotal)}</p>
              <Button asChild className="min-h-11 w-full bg-[#25D366] text-white hover:bg-[#1fb457]">
                <a href={bundleLink} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-4 w-4" />
                  Commander l'ensemble
                </a>
              </Button>
            </div>
          </div>
        </div>
      )}

      {recent.length > 0 && (
        <div>
          <p className="luxury-badge">Votre sélection</p>
          <h2 className="mt-3 text-2xl sm:text-3xl">Consultés récemment</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {recent.map((product) => <CompactProduct key={product.id} product={product} />)}
          </div>
        </div>
      )}
    </section>
  )
}
