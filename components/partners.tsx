"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const partners = [
  { name: "Partner 1", logo: "/images/logo-1.png" },
  { name: "Partner 2", logo: "/images/logo-2.jpeg" },
  { name: "Partner 3", logo: "/images/logo-3.png" },
  { name: "Partner 4", logo: "/images/logo-4.jpeg" },
  { name: "Partner 5", logo: "/images/logo-5.png" },
]

// Duplicate partners for seamless loop
const extendedPartners = [...partners, ...partners, ...partners]

export function Partners() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section
      ref={ref}
      className="relative py-20 px-6 overflow-hidden bg-transparent"
    >
      <div className="max-w-7xl mx-auto relative z-10 mb-12">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-3xl md:text-5xl font-bold text-white text-center text-balance"
        >
          Our Partners
        </motion.h2>
      </div>

      <div className="relative w-full overflow-hidden flex">
        <motion.div
          className="flex gap-4 md:gap-8 py-8 min-w-max"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            repeat: Number.POSITIVE_INFINITY,
            ease: "linear",
          }}
        >
          {[...partners, ...partners, ...partners, ...partners].map((partner, index) => (
            <div
              key={`partner-${index}`}
              className="flex-shrink-0 w-32 h-24 md:w-48 md:h-32 bg-[#000f3f]/30 border border-[#000e38] p-4 md:p-6 flex items-center justify-center group hover:border-[#C9A962]/70 transition-colors duration-300"
            >
              <img
                src={partner.logo || "/placeholder.svg"}
                alt={partner.name}
                className="max-w-full max-h-full object-contain group-hover:scale-110 transition-transform duration-300"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
