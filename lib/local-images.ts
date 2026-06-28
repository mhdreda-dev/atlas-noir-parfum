export const BRAND_IMAGE = "/atlasnoirlogo.jpeg"

export function getSafeProductImage(imageUrl?: string | null) {
  const value = imageUrl?.trim()

  if (!value) {
    return BRAND_IMAGE
  }

  if (value.startsWith("/products/") || value.startsWith("data:image/")) {
    return value
  }

  return BRAND_IMAGE
}
