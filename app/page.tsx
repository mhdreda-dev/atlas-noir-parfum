"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  CheckCircle2,
  Clock3,
  LockKeyhole,
  MessageCircle,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
  Users,
} from "lucide-react"
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion"
import { Footer } from "@/components/footer"
import { MotionPress, MotionReveal } from "@/components/luxury-motion"
import { Navigation } from "@/components/navigation"
import { LiveSocialProof } from "@/components/live-social-proof"
import { Button } from "@/components/ui/button"
import { BUSINESS_CONFIG, formatPrice, getWhatsAppLink } from "@/lib/constants"
import { BRAND_IMAGE, getSafeProductImage } from "@/lib/local-images"
import { PRODUCT_GENDER_LABELS, type ProductGender, withProductGender } from "@/lib/product-gender"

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

const heroPerfumeImages = [
  { src: "/1.jpg.avif", width: 1364, height: 1364 },
  { src: "/2.jpg.webp", width: 1850, height: 2000 },
  { src: "/3.jpg.webp", width: 1200, height: 1200 },
  { src: "/4.png.webp", width: 875, height: 876 },
]

const premiumGuarantees = [
  {
    icon: ShieldCheck,
    title: "Qualité sélectionnée",
    mobileText: "Senteurs premium choisies avec soin.",
    text: "Des senteurs choisies pour offrir une expérience élégante au quotidien.",
  },
  {
    icon: PackageCheck,
    title: "Commande simple",
    mobileText: "Choisissez puis confirmez sur WhatsApp.",
    text: "Choisissez votre parfum et confirmez directement votre commande sur WhatsApp.",
  },
  {
    icon: Truck,
    title: "Livraison au Maroc",
    mobileText: "Partout au Maroc, avec suivi clair.",
    text: "Livraison disponible partout au Maroc avec suivi clair de votre commande.",
  },
]

const testimonials = [
  {
    name: "Sara M.",
    context: "Cliente collection Femme",
    text: "La senteur était élégante, bien emballée, et la recommandation sur WhatsApp était très précise.",
  },
  {
    name: "Yassine B.",
    context: "Commande cadeau",
    text: "Service rapide, prix clair en DH et présentation premium. La personne a adoré le parfum.",
  },
  {
    name: "Nadia R.",
    context: "Conseil personnalisé",
    text: "J'ai décrit mon style et j'ai reçu une proposition adaptée, élégante et facile à commander.",
  },
]

const orderConfidence = [
  {
    icon: LockKeyhole,
    title: "Commande WhatsApp sécurisée",
    text: "Vous confirmez le parfum, le prix et l'adresse directement avec notre équipe avant validation.",
  },
  {
    icon: Clock3,
    title: "Livraison claire",
    text: "Confirmation rapide, préparation soignée puis suivi jusqu'à la livraison partout au Maroc.",
  },
  {
    icon: CheckCircle2,
    title: "Satisfaction accompagnée",
    text: "Un conseil humain avant la commande pour choisir une senteur adaptée à votre style et votre occasion.",
  },
]

const faqs = [
  {
    question: "Comment commander un parfum ?",
    answer: "Choisissez votre parfum, cliquez sur WhatsApp et confirmez simplement la référence, le prix et votre adresse.",
  },
  {
    question: "Livrez-vous partout au Maroc ?",
    answer: "Oui. La livraison est disponible partout au Maroc avec une confirmation et un suivi clair de votre commande.",
  },
  {
    question: "Pouvez-vous m'aider à choisir une senteur ?",
    answer: "Oui. Indiquez-nous vos goûts, votre budget et l'occasion sur WhatsApp pour recevoir une recommandation personnalisée.",
  },
  {
    question: "Quels sont les délais de livraison ?",
    answer: "Le délai est confirmé sur WhatsApp selon votre ville et la disponibilité du parfum choisi.",
  },
]

function productMessage(product: Product) {
  return getWhatsAppLink(
    `Bonjour ${BUSINESS_CONFIG.BRAND_NAME}, je souhaite commander ${product.name} à ${formatPrice(product.price)}.`,
  )
}

function ProductImage({ product, className }: { product?: Product; className?: string }) {
  const image = getSafeProductImage(product?.image_url)

  return (
    <img
      src={image}
      alt={product ? `${product.name} Atlas Noir Parfum` : "Atlas Noir Parfum"}
      loading="lazy"
      decoding="async"
      className={className}
      onError={(event) => {
        event.currentTarget.src = BRAND_IMAGE
      }}
    />
  )
}

function CollectionProductSection({
  badge,
  title,
  subtitle,
  products,
  loading,
}: {
  badge: string
  title: string
  subtitle: string
  products: Product[]
  loading: boolean
}) {
  return (
    <section className="px-4 py-7 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
      <div className="mx-auto max-w-7xl">
        <MotionReveal className="mb-5 flex flex-col justify-between gap-2 text-center sm:mb-8 sm:gap-5 sm:text-left md:flex-row md:items-end">
          <div className="min-w-0">
            <span className="luxury-badge">{badge}</span>
            <h2 className="mt-2 max-w-2xl text-2xl leading-tight sm:mt-4 sm:text-5xl">{title}</h2>
          </div>
          <p className="mx-auto max-w-xl text-sm text-[#2A2A2A]/65 sm:mx-0 sm:text-base">{subtitle}</p>
        </MotionReveal>

        {loading ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div key={index} className="premium-skeleton h-[30rem]" />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-3">
            {products.slice(0, 3).map((product, index) => (
              <MotionReveal
                key={product.id}
                delay={index * 0.08}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-[#C8A96B]/22 bg-white/68 shadow-xl shadow-[#C8A96B]/10 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#C8A96B]/45 hover:shadow-[#C8A96B]/18"
              >
                <div data-product-media className="relative aspect-[4/5] overflow-hidden bg-[#E8DCCB]">
                  <ProductImage
                    product={product}
                    className="h-full w-full object-cover object-center transition duration-700 sm:group-hover:scale-[1.045]"
                  />
                  <div className="absolute left-2 top-2 flex flex-col items-start gap-1.5 sm:hidden">
                    <span className="inline-flex min-h-7 min-w-[6.75rem] items-center justify-center rounded-full border border-[#C8A96B]/40 bg-[#2A2A2A]/92 px-2 text-[0.65rem] font-semibold text-[#F4D48C] shadow-lg backdrop-blur-md">
                      {index === 0 ? "Best Seller" : "Nouveauté"}
                    </span>
                    <span className="inline-flex min-h-7 min-w-[6.75rem] items-center justify-center rounded-full border border-white/70 bg-white/88 px-2 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#8C7140] backdrop-blur-md">
                      {product.stock_quantity > 0 ? "Disponible" : "Rupture"}
                    </span>
                  </div>
                  <span className="absolute left-4 top-4 hidden rounded-full border border-white/70 bg-white/78 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#8C7140] backdrop-blur-md sm:inline-flex">
                    {product.stock_quantity > 0 ? "Disponible" : "Rupture"}
                  </span>
                  <span className="absolute right-2 top-2 inline-flex min-h-7 min-w-[4.75rem] items-center justify-center rounded-full border border-white/70 bg-white/88 px-2 text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-[#8C7140] backdrop-blur-md sm:right-4 sm:top-4 sm:min-h-0 sm:min-w-0 sm:bg-white/78 sm:px-3 sm:py-1 sm:text-xs sm:tracking-[0.16em]">
                    {PRODUCT_GENDER_LABELS[product.gender]}
                  </span>
                  <span className="absolute bottom-4 left-4 hidden rounded-full border border-[#C8A96B]/45 bg-[#2A2A2A]/92 px-3 py-1 text-xs font-semibold text-[#F4D48C] shadow-lg backdrop-blur-md sm:inline-flex">
                    {index === 0 ? "Best Seller" : "Nouveauté"}
                  </span>
                </div>
                <div data-product-content className="flex flex-1 flex-col space-y-4 p-4 sm:p-5">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="line-clamp-2 min-h-12 text-xl leading-tight sm:min-h-0 sm:text-2xl">{product.name}</h3>
                    <p className="shrink-0 text-base font-semibold text-[#8C7140] sm:text-lg">
                      {formatPrice(product.price)}
                    </p>
                  </div>
                  <p className="line-clamp-2 text-sm text-[#2A2A2A]/62">
                    {product.notes || product.description || "Parfum 10k à la senteur premium."}
                  </p>
                  <Button
                    asChild
                    className="mt-auto min-h-11 w-full bg-[#2A2A2A] text-white hover:bg-[#C8A96B] hover:text-[#2A2A2A]"
                  >
                    <a
                      href={productMessage(product)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Commander ${product.name} sur WhatsApp`}
                    >
                      <MessageCircle className="h-4 w-4" />
                      Commander sur WhatsApp
                    </a>
                  </Button>
                </div>
              </MotionReveal>
            ))}
          </div>
        ) : (
          <MotionReveal className="rounded-lg border border-[#C8A96B]/22 bg-white/62 p-8 text-center shadow-lg shadow-[#C8A96B]/8">
            <p className="text-[#2A2A2A]/65">Aucun parfum dans cette collection pour le moment.</p>
          </MotionReveal>
        )}
      </div>
    </section>
  )
}

export default function Home() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)
  const [hasMounted, setHasMounted] = useState(false)
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  })
  const bottleY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -34])
  const bottleScale = useTransform(scrollYProgress, [0, 1], [1, reduceMotion ? 1 : 1.035])
  const glowY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -22])
  const mistY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -48])
  const particlesY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -28])
  const pointerX = useMotionValue(0)
  const parallaxX = useSpring(pointerX, { stiffness: 70, damping: 18 })

  useEffect(() => {
    setHasMounted(true)

    const fetchProducts = async () => {
      try {
        const response = await fetch("/api/products")
        if (!response.ok) throw new Error("Unable to load products")
        const data = await response.json()
        setProducts(data.map(withProductGender))
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const adviceMessage = getWhatsAppLink(
    `Bonjour ${BUSINESS_CONFIG.BRAND_NAME}, j'ai besoin d'un conseil pour choisir un parfum 10k adapté à mon style.`,
  )
  const collectionProducts = products.slice(0, 3)
  const bestSellers = products.filter((product) => product.id % 2 === 0).slice(0, 3)

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#FAF7F2] text-[#2A2A2A]">
      <Navigation />
      <LiveSocialProof />

      <main className="pb-[calc(7rem+env(safe-area-inset-bottom))] md:pb-0">
        <section
          data-home-section="hero"
          ref={heroRef}
          onPointerMove={(event) => {
            if (reduceMotion || event.pointerType === "touch") return
            const rect = event.currentTarget.getBoundingClientRect()
            pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 18)
          }}
          onPointerLeave={() => {
            pointerX.set(0)
          }}
          className="luxury-light-sweep relative isolate flex min-h-[580px] overflow-hidden px-4 py-3 sm:min-h-[780px] sm:px-6 sm:py-8 lg:min-h-[calc(100svh-12rem)] lg:px-8 lg:py-8 xl:min-h-[720px]"
        >
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_14%,rgba(255,255,255,0.98),transparent_16rem),radial-gradient(circle_at_58%_52%,rgba(222,190,121,0.38),transparent_25rem),linear-gradient(135deg,#fffdf8_0%,#fbf2e2_47%,#ead7b8_100%)]"
            style={hasMounted ? { y: particlesY } : undefined}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[14%] -z-10 h-56 w-[86vw] -translate-x-1/2 rounded-full bg-white/48 blur-3xl sm:h-72 lg:h-96"
            style={hasMounted ? { y: mistY } : undefined}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[36%] -z-10 h-48 w-48 -translate-x-1/2 rounded-full bg-[#D7B870]/24 blur-3xl sm:h-72 sm:w-72"
            style={hasMounted ? { y: glowY, scale: bottleScale } : undefined}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute left-[10%] top-[18%] h-1.5 w-1.5 rounded-full bg-[#D7B870]/70 shadow-[0_0_18px_rgba(215,184,112,0.62)] sm:left-[18%]"
            style={hasMounted ? { y: particlesY } : undefined}
          />
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute right-[12%] top-[30%] h-1 w-1 rounded-full bg-white/90 shadow-[0_0_16px_rgba(255,255,255,0.82)] sm:right-[20%]"
            style={hasMounted ? { y: mistY } : undefined}
          />
          {[
            "left-[19%] top-[45%] h-1 w-1 bg-[#C8A96B]/70",
            "right-[18%] top-[58%] h-1.5 w-1.5 bg-white/80",
            "bottom-[21%] left-[16%] h-1 w-1 bg-[#D7B870]/70 sm:left-[25%]",
          ].map((particleClass, index) => (
            <motion.div
              key={particleClass}
              aria-hidden="true"
              className={`pointer-events-none absolute rounded-full shadow-[0_0_16px_rgba(200,169,107,0.58)] ${particleClass}`}
              animate={reduceMotion ? undefined : { y: [0, index % 2 ? -14 : 12, 0], opacity: [0.48, 0.88, 0.48] }}
              transition={{ duration: 8 + index, repeat: Infinity, ease: "easeInOut" }}
              style={hasMounted ? { y: particlesY } : undefined}
            />
          ))}

          <div className="relative mx-auto flex w-full max-w-7xl flex-col items-center justify-center text-center">
            <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[#D7B870]/42 bg-white/78 px-2.5 py-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.09em] text-[#8C7140] shadow-sm shadow-[#D7B870]/10 backdrop-blur-xl min-[390px]:px-3 min-[390px]:text-[0.58rem] sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.2em]"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                <span>PARFUMS 10K · SENTEURS PREMIUM</span>
              </motion.div>

              <motion.h1
                initial={false}
                className="mt-2 max-w-[21.5rem] text-[1.82rem] font-semibold leading-[0.98] text-[#241D15] text-balance min-[390px]:max-w-[23rem] min-[390px]:text-[1.95rem] min-[430px]:max-w-[25rem] min-[430px]:text-[2.08rem] sm:mt-5 sm:max-w-4xl sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Atlas Noir Parfum
              </motion.h1>
              <motion.p
                initial={false}
                className="mt-2 max-w-[21rem] text-[0.78rem] leading-5 text-[#4B4034]/80 min-[430px]:max-w-[24rem] min-[430px]:text-[0.82rem] sm:mt-4 sm:max-w-2xl sm:text-base sm:leading-7 lg:text-lg lg:leading-8"
              >
                Des parfums 10k sélectionnés avec soin, au style élégant et au meilleur rapport qualité-prix.
              </motion.p>
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.24 }}
                className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#D7B870]/35 bg-white/75 px-2.5 py-1.5 text-[0.68rem] font-medium text-[#4B4034] shadow-sm backdrop-blur-xl sm:mt-3 sm:gap-2 sm:px-3 sm:py-2 sm:text-xs"
              >
                <Users className="h-4 w-4 text-[#B89455]" />
                <span>Approuvé par nos clients</span>
                <span className="flex text-[#C8A96B]" role="img" aria-label="Note cinq étoiles">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star key={index} className="h-3 w-3 fill-current" />
                  ))}
                </span>
              </motion.div>
            </div>

            <motion.div
              aria-hidden="true"
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94, y: 24 }}
              animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto -mt-1 h-[168px] w-full max-w-[20rem] min-[390px]:h-[176px] min-[430px]:h-[184px] min-[430px]:max-w-[22rem] sm:-mt-5 sm:h-[330px] sm:max-w-[36rem] lg:-mt-6 lg:h-[370px] lg:max-w-[46rem]"
              style={hasMounted ? { y: bottleY, scale: bottleScale, x: parallaxX } : undefined}
            >
              <motion.div
                initial={false}
                className="absolute left-1/2 top-[53%] h-36 w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D7B870]/34 blur-3xl sm:h-48 lg:h-56"
                animate={reduceMotion ? undefined : { opacity: [0.34, 0.58, 0.34], scale: [0.96, 1.08, 0.96] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                style={hasMounted ? { y: glowY } : undefined}
              />
              <motion.div
                initial={false}
                className="absolute left-[23%] top-[14%] h-24 w-24 rounded-full bg-white/56 blur-2xl sm:h-40 sm:w-40"
                style={hasMounted ? { y: mistY } : undefined}
              />
              <motion.div
                initial={false}
                className="absolute right-[19%] top-[20%] h-20 w-20 rounded-full bg-[#F4DEAE]/52 blur-2xl sm:h-36 sm:w-36"
                style={hasMounted ? { y: particlesY } : undefined}
              />

              <div className="absolute inset-x-12 bottom-0 h-14 rounded-[50%] bg-[radial-gradient(ellipse_at_center,rgba(143,108,52,0.22),rgba(255,255,255,0)_68%)] blur-sm sm:inset-x-40 sm:h-20 lg:inset-x-56" />

              {heroPerfumeImages.map((image, imageIndex) => {
                const slotPaths = [
                  "translate3d(-50%, -52%, 0) scale(1)",
                  "translate3d(-122%, -42%, 0) scale(0.58)",
                  "translate3d(20%, -45%, 0) scale(0.62)",
                  "translate3d(-50%, 24%, 0) scale(0.48)",
                  "translate3d(-50%, -52%, 0) scale(1)",
                ]
                const slotOpacity = [1, 0.78, 0.86, 0.7, 1]
                const slotZIndex = [24, 12, 16, 8, 24]
                const cardPaths = Array.from({ length: 5 }, (_, step) => slotPaths[(step + imageIndex) % 4])
                const cardOpacity = Array.from({ length: 5 }, (_, step) => slotOpacity[(step + imageIndex) % 4])
                const cardZIndex = Array.from({ length: 5 }, (_, step) => slotZIndex[(step + imageIndex) % 4])

                return (
                <motion.div
                  key={image.src}
                  initial={false}
                  className="absolute left-1/2 top-[48%]"
                  style={hasMounted ? { y: [particlesY, mistY, glowY, bottleY][imageIndex] } : undefined}
                >
                  <motion.div
                    animate={
                      reduceMotion
                        ? { opacity: cardOpacity[0], transform: cardPaths[0], zIndex: cardZIndex[0] }
                        : { opacity: cardOpacity, transform: cardPaths, zIndex: cardZIndex }
                    }
                    transition={{
                      duration: 20,
                      times: [0, 0.25, 0.5, 0.75, 1],
                      repeat: reduceMotion ? 0 : Infinity,
                      ease: [0.45, 0, 0.18, 1],
                    }}
                    className="h-[160px] w-[105px] min-[390px]:h-[168px] min-[390px]:w-[110px] min-[430px]:h-[176px] min-[430px]:w-[116px] sm:h-[284px] sm:w-[184px] lg:h-[326px] lg:w-[210px]"
                  >
                    <motion.div
                      animate={
                        reduceMotion
                          ? undefined
                          : {
                              y: [0, imageIndex % 2 ? -8 : 9, 0],
                              x: [0, imageIndex % 2 ? 5 : -5, 0],
                              rotate: [-1.2, 1.4, -1.2],
                              scale: [1, 1.03, 1],
                            }
                      }
                      transition={{
                        duration: 5.6 + imageIndex * 0.35,
                        repeat: reduceMotion ? 0 : Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative h-full w-full overflow-hidden rounded-[3rem_3rem_2rem_2rem] border border-white/75 bg-white/58 p-2 shadow-[0_30px_88px_rgba(137,102,47,0.3),inset_18px_0_30px_rgba(255,255,255,0.68)] backdrop-blur-xl sm:rounded-[4.25rem_4.25rem_2.75rem_2.75rem] sm:p-3"
                    >
                      <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.78),rgba(255,248,236,0.18)_42%,rgba(211,174,102,0.14)_70%,rgba(255,255,255,0.54))]" />
                      <Image
                        src={image.src}
                        alt=""
                        width={image.width}
                        height={image.height}
                        priority={imageIndex === 0}
                        sizes="(max-width: 640px) 164px, (max-width: 1024px) 236px, 282px"
                        className="relative h-full w-full rounded-[2.35rem_2.35rem_1.65rem_1.65rem] object-contain object-center sm:rounded-[3.5rem_3.5rem_2.2rem_2.2rem]"
                      />
                      <div className="absolute left-[18%] top-[16%] h-[62%] w-5 rounded-full bg-white/56 blur-sm sm:w-7" />
                      <div className="absolute inset-x-5 bottom-3 h-10 rounded-[50%] bg-white/22 blur-md" />
                      <div className="absolute bottom-3 left-1/2 h-px w-[72%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.74),transparent)]" />
                    </motion.div>
                  </motion.div>
                </motion.div>
                )
              })}

              <div className="absolute left-[18%] top-[24%] h-[48%] w-px rotate-12 bg-white/52 shadow-[0_0_22px_rgba(255,255,255,0.88)]" />
              <div className="absolute right-[20%] top-[18%] h-[54%] w-px -rotate-12 bg-white/48 shadow-[0_0_20px_rgba(255,255,255,0.82)]" />
              <div className="absolute bottom-[18%] left-1/2 h-px w-[68%] -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.72),transparent)]" />
            </motion.div>

            <div className="relative z-20 mx-auto flex w-full max-w-4xl flex-col items-center">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="-mt-1 grid w-full max-w-[21rem] gap-2 min-[430px]:max-w-[23rem] sm:-mt-5 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:gap-3 lg:-mt-7"
              >
                <MotionPress className="w-full sm:w-auto">
                  <Button
                    asChild
                    size="lg"
                    className="luxury-cta-shimmer min-h-11 w-full rounded-full bg-[#2A2A2A] px-5 text-sm font-semibold text-white shadow-[0_14px_38px_rgba(42,42,42,0.28)] ring-1 ring-[#D7B870]/45 hover:-translate-y-0.5 hover:bg-[#B89455] hover:shadow-[0_18px_46px_rgba(184,148,85,0.34)] sm:min-h-12 sm:w-auto sm:px-8"
                  >
                    <a
                      href={adviceMessage}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Commander sur WhatsApp"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Commander sur WhatsApp
                    </a>
                  </Button>
                </MotionPress>
                <MotionPress className="w-full sm:w-auto">
                  <Button
                    asChild
                    variant="outline"
                    size="lg"
                    className="min-h-11 w-full rounded-full border-[#D7B870]/45 bg-white/76 px-5 text-sm font-semibold text-[#4B4034] shadow-sm shadow-[#D7B870]/10 hover:bg-[#F3E7D4] sm:min-h-12 sm:w-auto sm:px-7"
                  >
                    <Link href="/collection" aria-label="Voir la collection de parfums">
                      <ShoppingBag className="h-4 w-4" />
                      Voir la collection
                    </Link>
                  </Button>
                </MotionPress>
              </motion.div>

            </div>
          </div>
        </section>

        <section data-home-section="guarantees" className="px-4 py-6 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <MotionReveal className="mb-4 text-center sm:mb-8 sm:text-left md:flex md:items-end md:justify-between md:gap-5">
              <div>
                <span className="luxury-badge">Garanties premium</span>
                <h2 className="mx-auto mt-2 max-w-3xl text-xl leading-tight sm:mx-0 sm:mt-4 sm:text-5xl">
                  Une commande simple, sûre et élégante.
                </h2>
              </div>
              <p className="hidden max-w-xl text-[#2A2A2A]/65 sm:block">
                Les garanties essentielles sont visibles avant l'achat pour réduire l'hésitation et clarifier la promesse.
              </p>
            </MotionReveal>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              {premiumGuarantees.map((guarantee, index) => {
                const Icon = guarantee.icon
                return (
                  <MotionReveal
                    key={guarantee.title}
                    delay={index * 0.06}
                    className="flex min-h-[8.25rem] min-w-0 flex-col items-center justify-center rounded-lg border border-[#C8A96B]/22 bg-white/68 p-2 text-center shadow-lg shadow-[#C8A96B]/8 backdrop-blur-xl md:min-h-0 md:items-start md:justify-start md:p-5 md:text-left"
                  >
                    <div className="mb-2 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-[#C8A96B]/28 bg-[#F8F4EE] text-[#C8A96B] md:mb-5 md:h-12 md:w-12">
                      <Icon className="h-4 w-4 md:h-5 md:w-5" />
                    </div>
                    <h3 className="flex min-h-8 items-center font-sans text-[0.68rem] font-semibold leading-tight md:min-h-0 md:text-lg">{guarantee.title}</h3>
                    <p className="mt-1 break-words hyphens-auto text-[0.62rem]! leading-4! text-[#2A2A2A]/68 md:hidden">
                      {guarantee.mobileText}
                    </p>
                    <p className="mt-3 hidden break-words text-sm! leading-7! text-[#2A2A2A]/68 md:block">
                      {guarantee.text}
                    </p>
                  </MotionReveal>
                )
              })}
            </div>
          </div>
        </section>

        <CollectionProductSection
          badge="Collection"
          title="Notre collection"
          subtitle="Des parfums 10k sélectionnés avec soin pour chaque style."
          products={collectionProducts}
          loading={loading}
        />

        <CollectionProductSection
          badge="Best sellers"
          title="Les favoris de nos clients"
          subtitle="Les senteurs Atlas Noir les plus appréciées du moment."
          products={bestSellers.length > 0 ? bestSellers : collectionProducts}
          loading={loading}
        />

        <section data-home-section="how-to-order" className="px-4 py-7 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <MotionReveal className="mb-5 text-center sm:mb-8">
              <span className="luxury-badge">Comment commander</span>
              <h2 className="mx-auto mt-2 max-w-3xl text-2xl leading-tight sm:mt-4 sm:text-5xl">
                Simple sur WhatsApp, suivie jusqu'à votre porte.
              </h2>
            </MotionReveal>
            <div className="grid gap-2 sm:gap-3 md:grid-cols-3">
              {orderConfidence.map((item, index) => {
                const Icon = item.icon
                return (
                  <MotionReveal
                    key={item.title}
                    delay={index * 0.05}
                    className="flex items-center gap-3 rounded-lg border border-[#C8A96B]/22 bg-white/68 p-3 shadow-lg shadow-[#C8A96B]/8 backdrop-blur-xl md:block md:p-5"
                  >
                    <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#2A2A2A] text-[#F4D48C] md:mb-4 md:h-11 md:w-11">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-sans text-[0.78rem] font-semibold md:text-base">{item.title}</h3>
                      <p className="mt-1 text-[0.7rem] leading-5 text-[#2A2A2A]/68 md:mt-2 md:text-sm md:leading-7">{item.text}</p>
                    </div>
                  </MotionReveal>
                )
              })}
            </div>
          </div>
        </section>

        <section data-home-section="faq" className="px-4 py-7 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-4xl">
            <MotionReveal className="mb-5 text-center sm:mb-8">
              <span className="luxury-badge">Questions fréquentes</span>
              <h2 className="mx-auto mt-2 text-2xl leading-tight sm:mt-4 sm:text-5xl">Tout savoir avant de commander.</h2>
            </MotionReveal>
            <div className="space-y-2 sm:space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-lg border border-[#C8A96B]/24 bg-white/72 p-3 shadow-lg shadow-[#C8A96B]/7 backdrop-blur-xl sm:p-5"
                >
                  <summary className="min-h-6 cursor-pointer list-none pr-8 text-sm font-semibold text-[#2A2A2A] marker:content-none sm:text-base">
                    {faq.question}
                    <span className="float-right text-[#8C7140] transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-2 border-t border-[#C8A96B]/18 pt-2 text-xs leading-5 text-[#2A2A2A]/68 sm:mt-3 sm:pt-3 sm:text-sm sm:leading-7">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section data-home-section="reviews" className="px-4 py-7 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <MotionReveal className="mb-5 text-center sm:mb-8">
              <span className="luxury-badge">Avis clients</span>
              <h2 className="mx-auto mt-2 max-w-3xl text-2xl leading-tight sm:mt-4 sm:text-5xl">
                Des achats guidés avec soin.
              </h2>
            </MotionReveal>
            <div className="grid gap-4 md:grid-cols-3">
              {testimonials.map((testimonial, index) => (
                <MotionReveal
                  key={testimonial.name}
                  delay={index * 0.06}
                  className="rounded-lg border border-[#C8A96B]/22 bg-white/68 p-4 shadow-lg shadow-[#C8A96B]/8 backdrop-blur-xl sm:p-5"
                >
                  <div className="mb-3 flex gap-1 text-[#C8A96B] sm:mb-5" role="img" aria-label="Avis cinq étoiles">
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm leading-6 text-[#2A2A2A]/72 sm:leading-7">"{testimonial.text}"</p>
                  <div className="mt-3 border-t border-[#C8A96B]/18 pt-3 sm:mt-5 sm:pt-4">
                    <div className="font-sans text-sm font-semibold">{testimonial.name}</div>
                    <div className="mt-1 text-xs uppercase tracking-[0.14em] text-[#8C7140]">{testimonial.context}</div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </section>

        <section data-home-section="final-cta" className="px-4 py-5 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
          <MotionReveal className="mx-auto grid max-w-7xl gap-2 rounded-lg border border-[#C8A96B]/28 bg-white/70 p-2.5 shadow-xl shadow-[#C8A96B]/10 backdrop-blur-xl sm:gap-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div>
              <span className="luxury-badge">Conseil personnalisé</span>
              <h2 className="mt-1.5 text-xl leading-tight sm:mt-4 sm:text-5xl">Besoin d'un conseil parfum ?</h2>
              <p className="mt-4 hidden max-w-2xl text-[#2A2A2A]/65 sm:block sm:text-base sm:leading-7">
                Parlez-nous de votre style, de votre budget en DH et de l'occasion. Nous vous recommandons le parfum
                10k le plus adapté.
              </p>
            </div>
            <MotionPress>
              <Button asChild size="sm" className="min-h-11 w-full bg-[#25D366] px-3 text-xs text-white shadow-lg shadow-[#25D366]/15 hover:bg-[#1fb457] sm:h-12 sm:w-auto sm:px-7 sm:text-base">
                <a href={adviceMessage} target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  WhatsApp
                </a>
              </Button>
            </MotionPress>
          </MotionReveal>
        </section>

      </main>

      <div data-mobile-sticky-cta className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C8A96B]/24 bg-[#FAF7F2]/92 p-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-2xl shadow-[#2A2A2A]/10 backdrop-blur-xl md:hidden">
        <Button asChild size="lg" className="min-h-11 w-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/15 hover:bg-[#1fb457]">
          <a href={adviceMessage} target="_blank" rel="noopener noreferrer" aria-label="Commander ou demander conseil sur WhatsApp">
            <MessageCircle className="h-4 w-4" />
            Commander sur WhatsApp
          </a>
        </Button>
      </div>

      <Footer />
    </div>
  )
}
