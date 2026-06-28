
// Business Configuration
export const BUSINESS_CONFIG = {
  // WhatsApp Business Number
  WHATSAPP_NUMBER: "212625685698",
  WHATSAPP_DISPLAY: "0625685698",
  
  // Brand
  BRAND_NAME: "Atlas Noir Parfum",
  TAGLINE: "Parfums 10k et senteurs premium",
  
  // Currency
  CURRENCY_SYMBOL: "DH",
  CURRENCY_CODE: "MAD",
  
  // Contact Information
  LOCATION_ADDRESS: "Livraison partout au Maroc",
  LOCATION_NAME: "Maroc",
  
  // Social Media
  INSTAGRAM_HANDLE: "atlasnoirparfum",
  INSTAGRAM_URL: "https://www.instagram.com/atlasnoirparfum",
} as const

export const formatPrice = (price: number): string => {
  return `${price.toLocaleString("fr-MA")} ${BUSINESS_CONFIG.CURRENCY_SYMBOL}`
}

export const getWhatsAppLink = (message: string): string => {
  return `https://wa.me/${BUSINESS_CONFIG.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
