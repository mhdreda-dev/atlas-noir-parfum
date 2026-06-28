"use client"

import { formatPrice } from "@/lib/constants"

type InventoryProduct = {
  id: number
  name: string
  price: number
  stock_quantity: number
}

export function InventoryChart({ products }: { products: InventoryProduct[] }) {
  const topProducts = [...products]
    .sort((a, b) => b.stock_quantity - a.stock_quantity)
    .slice(0, 6)
  const maxStock = Math.max(...topProducts.map((product) => product.stock_quantity), 1)

  return (
    <div className="luxury-glass mb-6 rounded-xl p-5 sm:p-6">
      <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Vue inventaire</p>
          <h2 className="mt-2 text-2xl">Stock par produit</h2>
        </div>
        <p className="text-sm text-foreground/60">Top 6 par quantité disponible</p>
      </div>
      <div className="mt-6 grid h-48 grid-cols-3 items-end gap-3 sm:grid-cols-6">
        {topProducts.map((product) => (
          <div key={product.id} className="flex h-full min-w-0 flex-col justify-end gap-2">
            <div className="relative flex-1 rounded-t-lg bg-secondary/55">
              <div
                className="absolute inset-x-0 bottom-0 rounded-t-lg bg-gradient-to-t from-[#8C7140] to-[#D9BD80] transition-[height] duration-500"
                style={{ height: `${Math.max((product.stock_quantity / maxStock) * 100, 5)}%` }}
                title={`${product.stock_quantity} unités · ${formatPrice(product.price)}`}
              />
            </div>
            <p className="truncate text-center text-[0.65rem] font-medium text-foreground/65">{product.name}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
