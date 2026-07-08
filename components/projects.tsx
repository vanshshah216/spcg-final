"use client"

import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  AnimatePresence,
} from "framer-motion"
import { useRef, useState, useEffect, useCallback } from "react"
import { X } from "lucide-react"

const projects = [
  {
    id: 1,
    title: "Alumni Association",
    category: "Operations & Tools",
    description: "Alumni SaaS Portal vendor selection and implementation support.",
    details:
      "SPCG supported the Alumni Association in selecting a suitable Alumni SaaS Portal by conducting a structured comparative business analysis (CBA) of 8–10 vendors. Using a standardized evaluation framework covering functionality, security, user experience, cost–value, and vendor credibility, SPCG shortlisted three vendors. The committee facilitated multiple vendor discussions and technical deep dives, enabling the Alumni Association to onboard a scalable, secure, and value-aligned solution.",
    fullDescription:
      "Evaluation Methodology\nEach vendor was assessed using a standardized evaluation framework developed by SPCG, covering:\n\n• Functional Capabilities\nAlumni database management, event handling, communication tools, donation & payment workflows\n\n• Technical & Security Aspects\nData privacy, platform scalability, system reliability, and integration support\n\n• User Experience\nEase of use for administrators and alumni, UI/UX quality, accessibility\n\n• Cost–Value Assessment\nPricing structures, long-term cost efficiency, feature-to-cost alignment\n\n• Vendor Credibility & Support\nTrack record, customer references, post-deployment support, SLAs",
    images: [] as string[],
  },
  {
    id: 2,
    title: "Echoing Healthy Ageing",
    category: "Digital Therapy & Care Management",
    description:
      "Digital therapy & care platform for senior care, offering secure session booking, automated reminders, online payments, and admin analytics.",
    details:
      "Full-stack digital therapy & care management platform for senior care, with secure session booking, automated reminders, online payments, and admin analytics.",
    fullDescription: `Project Overview:
SPCG built a secure, scalable platform for Echoing Healthy Ageing, centralizing client bookings, therapist schedules, and admin operations. Designed for sensitive healthcare data, it ensures real-time session management and a user-friendly experience for elderly clients.

Business Problem:
The platform needed to handle multiple user roles, prevent scheduling conflicts, ensure data privacy, automate reminders and payments, and provide full admin visibility. Existing tools were fragmented and not healthcare-grade.

Solution & Features:

Role-Based Access: Clients book sessions, view therapists, get reminders; Therapists manage schedules & reports; Admins track operations & analytics.

Secure Auth & Access Control: Supabase authentication with role-specific UI.

Smart Booking: Real-time availability, session lifecycle management, admin overrides.

Automated Communication: WhatsApp reminders reduce missed sessions.

Payments: Razorpay integration for secure, transparent transactions.

Analytics: Dashboard for session volumes, therapist activity, and platform insights.

Impact:
Reduced manual work, improved session reliability, enhanced client experience, full admin visibility, and secure handling of healthcare data. Foundation ready for analytics and AI-driven insights.`,
    viewLiveUrl: "https://eha-rose.vercel.app/",
    images: [
      "/images/eha-group.jpg",
      "/images/eha-screenshot-1.png",
      "/images/eha-screenshot-2.png",
      "/images/eha-screenshot-3.png",
    ],
  },
  {
    id: 3,
    title: "Blueberry Fin",
    category: "Financial Technology",
    description: "Financial modeling and strategic positioning for a rapidly scaling fintech company.",
    details:
      "SPCG partnered with Blueberry Fin to refine their market positioning and optimize their financial models. The project focused on aligning their product offerings with market demands, streamlining revenue streams, and creating a scalable operational framework.",
    fullDescription:
      "Strategic Alignment & Financial Optimization\n\n• Market Analysis & Positioning\nConducted deep-dive analysis into the fintech landscape to carve out a unique value proposition for Blueberry Fin's services.\n\n• Financial Modeling\nDeveloped robust financial projections and scenario analyses to support future funding rounds and sustainable growth.\n\n• Operational Strategy\nCreated scalable frameworks to handle increasing transaction volumes without compromising on user experience or security.\n\n• Growth Initiatives\nIdentified key partnership opportunities to drive user acquisition and expand market reach.",
    viewLiveUrl: "https://www.blueberryfin.com/",
    images: [
      "/images/blueberry-screenshot-1.png",
      "/images/blueberry-screenshot-2.png",
    ],
  },
  {
    id: 4,
    title: "Loopify",
    category: "Sustainability & Tech",
    description: "End-to-end platform architecture and strategic roadmap for a circular economy startup.",
    details:
      "SPCG worked closely with Loopify to design a seamless digital experience that connects eco-conscious consumers with sustainable products. We provided a comprehensive technology architecture and go-to-market strategy.",
    fullDescription:
      "Empowering the Circular Economy\n\n• Platform Architecture\nDesigned a scalable, cloud-native architecture capable of supporting complex supply chain tracking and vendor integrations.\n\n• User Experience Strategy\nMapped out intuitive user journeys to simplify the process of discovering and purchasing sustainable products.\n\n• Go-To-Market Plan\nFormulated a targeted launch strategy focusing on key demographics and strategic brand partnerships to maximize initial impact.\n\n• Impact Measurement\nIntegrated analytics to track and display the environmental impact of user purchases, enhancing brand transparency and customer loyalty.",
    images: ["/images/loopify-logo.png"],
  },
  {
    id: 5,
    title: "Boncare Insurance Solutions",
    category: "Corporate Insurance Platform",
    description:
      "A comprehensive platform for corporate and individual insurance management, focusing on clarity, trust, and expert support.",
    details:
      "Boncare delivers clear, human insurance advice with practical solutions and long-term, dedicated support when it matters most. Built on years of corporate exposure, it guides businesses and families with clarity and care.",
    fullDescription:
      "Everything Your Business Needs - Covered\n\n• Seamless Corporate & Individual Portals\nTailored digital experiences for enterprises, MSMEs, and individual policyholders to easily discover and manage coverage.\n\n• Claims Assistance Workflow\nStreamlined digital claims filing and tracking system ensuring fast, transparent resolution when it matters most.\n\n• Intelligent Quotation Engine\nIntegrated robust form processes to instantly connect prospective clients with tailored insurance solutions.\n\n• Policy Management\nEnd-to-end management from group health to liability and cyber insurance, all within an intuitive dashboard.",
    viewLiveUrl: "https://boncare1.lovable.app/corporate",
    images: [
      "/images/boncare-screenshot-1.png",
      "/images/boncare-screenshot-2.png",
      "/images/boncare-screenshot-3.png",
      "/images/boncare-screenshot-4.png",
    ],
  },
  {
    id: 6,
    title: "Polyblend",
    category: "Website Design & Development",
    description: "Redesigned and developed the complete website with a modern, user-friendly UI/UX.",
    details:
      "SPCG redesigned and developed the complete website for Polyblend, focusing on a modern, user-friendly UI/UX. Improved the overall visual design, navigation, and user experience while optimizing performance for faster load times.",
    fullDescription:
      "Project Duration: 1 March – 30 June\n\n• UI/UX Redesign\nModernized the overall visual design and navigation to provide an intuitive and seamless browsing experience.\n\n• Performance Optimization\nOptimized the website for significantly faster load times and better responsiveness across all devices.\n\n• Interactive Elements\nAdded engaging interactive components and responsive layouts to create a more engaging, intuitive, and seamless browsing experience across all devices.",
    viewLiveUrl: "https://polyblend.net/",
    images: [
      "/images/polyblend-screenshot-1.png",
      "/images/polyblend-screenshot-2.png",
      "/images/polyblend-screenshot-3.png",
      "/images/polyblend-screenshot-4.png",
    ],
  },
]

type ScrollMetrics = {
  maxTranslate: number
  sectionHeight: number
}

function measureTrack(track: HTMLElement): ScrollMetrics {
  const trackWidth = track.scrollWidth
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight
  const maxTranslate = Math.max(0, trackWidth - viewportWidth)

  return {
    maxTranslate,
    sectionHeight: maxTranslate + viewportHeight,
  }
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [expandedProject, setExpandedProject] = useState<number | null>(null)
  const [enlargedImage, setEnlargedImage] = useState<string | null>(null)
  const isInView = useInView(sectionRef, { once: true, margin: "-80px" })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleWheel = (e: WheelEvent) => {
      // Only apply horizontal scroll on non-mobile devices (>=768px)
      if (window.innerWidth < 768) return;
      
      // Convert vertical scroll to horizontal scroll
      if (e.deltaY !== 0) {
        e.preventDefault()
        container.scrollBy({
          left: e.deltaY * 8,
          behavior: 'auto'
        })
      }
    }

    // Use passive: false to allow preventDefault
    container.addEventListener('wheel', handleWheel, { passive: false })
    return () => container.removeEventListener('wheel', handleWheel)
  }, [])

  // Track the scroll progress of the container itself
  const { scrollXProgress } = useScroll({
    container: containerRef,
  })

  const progressWidth = useTransform(scrollXProgress, [0, 1], ["0%", "100%"])
  const selectedProject = projects.find((p) => p.id === expandedProject)

  return (
    <>
        <div ref={sectionRef} className="relative h-screen w-full overflow-hidden bg-[#0a192f] flex flex-col md:block">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none relative md:absolute inset-x-0 pt-32 pb-8 md:pt-0 md:top-32 z-20 text-center text-3xl font-bold text-balance text-white md:text-5xl"
          >
            Featured Projects
          </motion.h2>

          {/* Edge fades for aesthetic */}
          <div className="hidden md:block pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0a192f] to-transparent sm:w-24" />
          <div className="hidden md:block pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0a192f] to-transparent sm:w-24" />

          {/* The scrolling container */}
          <div 
            ref={containerRef}
            className="flex h-full w-full md:items-center overflow-y-auto overflow-x-hidden md:overflow-x-auto md:overflow-y-hidden hide-scrollbar scroll-smooth px-[clamp(1.5rem,5vw,4rem)] pb-[150px] md:pb-0"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            <div className="flex flex-col md:flex-row h-max md:h-full items-center gap-[clamp(4rem,8vw,7.5rem)] relative w-full md:w-max pb-24 md:pb-16 pt-8 md:pt-32 mx-auto">
              
              {/* Desktop Gold Line */}
              <div className="hidden md:block absolute left-0 right-0 h-1 top-1/2 -translate-y-1/2 bg-[#C9A962]/20 rounded-full z-0 pointer-events-none">
                <motion.div
                  className="h-full origin-left bg-gradient-to-r from-[#C9A962]/40 via-[#FFDF88] to-[#C9A962] rounded-full"
                  style={{ width: progressWidth, scaleX: 1, boxShadow: "0 0 20px rgba(212, 175, 55, 0.8)" }}
                />
              </div>

              {/* Mobile Gold Line */}
              <div className="md:hidden absolute top-0 bottom-0 w-1 left-1/2 -translate-x-1/2 bg-gradient-to-b from-[#C9A962]/0 via-[#C9A962]/80 to-[#C9A962]/0 rounded-full z-0 pointer-events-none" style={{ boxShadow: "0 0 15px rgba(212, 175, 55, 0.5)" }} />

              {projects.map((project, index) => (
                <div key={project.id} className="relative z-10 flex flex-col items-center">
                  
                  {/* Node on the central line */}
                  <div className="absolute top-1/2 -translate-y-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full border-2 border-[#C9A962] bg-[#0a192f] z-0" style={{ boxShadow: "0 0 10px rgba(212, 175, 55, 0.5)" }} />

                  <motion.article
                    initial={{ opacity: 0, y: 28 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{
                      duration: 0.65,
                      delay: 0.08 * index,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={{
                      y: -6,
                      boxShadow:
                        "0 24px 48px rgba(0, 0, 0, 0.35), 0 0 40px rgba(212, 175, 55, 0.25)",
                    }}
                    onClick={() => setExpandedProject(project.id)}
                    className="group w-[min(85vw,340px)] shrink-0 cursor-pointer border border-[#C9A962]/30 bg-[#000f3f]/95 p-5 shadow-2xl backdrop-blur-sm transition-[border-color,box-shadow,transform] duration-500 hover:border-[#C9A962]/55 sm:w-80 sm:p-6 z-10"
                  >
                    <div className="mb-2 text-[10px] font-semibold tracking-wider text-[#C9A962] uppercase sm:text-xs">
                      {project.category}
                    </div>
                    <h3 className="mb-2 text-base leading-tight font-bold text-balance text-white sm:text-lg md:text-xl">
                      {project.title}
                    </h3>
                    <p className="mb-4 line-clamp-3 text-xs leading-relaxed text-[#B8C5D4] sm:text-sm">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between border-t border-[#C9A962]/20 pt-3">
                      <span className="text-xs font-semibold tracking-wider text-[#C9A962] uppercase transition-colors group-hover:text-white">
                        View More →
                      </span>
                    </div>
                  </motion.article>
                </div>
              ))}
            </div>
          </div>
        </div>


      <AnimatePresence>
        {selectedProject && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4 backdrop-blur-md"
            onClick={() => setExpandedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="relative max-h-[85vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#C9A962]/50 bg-gradient-to-br from-[#000923] via-[#000d33] to-[#001339]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setExpandedProject(null)}
                className="sticky top-0 right-0 z-10 bg-[#000923]/80 p-4 backdrop-blur-sm transition-colors hover:bg-[#000923]/95"
              >
                <X className="h-6 w-6 text-[#C9A962]" />
              </button>

              <div className="space-y-6 p-6 sm:p-8 md:p-10">
                <div>
                  <div className="mb-2 text-sm tracking-wider text-[#C9A962] uppercase">
                    {selectedProject.category}
                  </div>
                  <h2 className="mb-4 text-4xl font-bold text-balance text-white sm:text-5xl">
                    {selectedProject.title}
                  </h2>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xl font-semibold text-[#C9A962]">Overview</h3>
                  <p className="text-base leading-relaxed whitespace-pre-wrap text-gray-300">
                    {selectedProject.details}
                  </p>
                </div>

                <div className="space-y-4 border-t border-[#C9A962]/30 pt-6">
                  <h3 className="text-xl font-semibold text-[#C9A962]">Details</h3>
                  <p className="text-base leading-relaxed whitespace-pre-wrap text-gray-300">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {selectedProject.images.length > 0 && (
                  <div className="space-y-4 border-t border-[#C9A962]/30 pt-6">
                    <h3 className="text-xl font-semibold text-[#C9A962]">Project Gallery</h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {selectedProject.images.map((imgSrc, i) => (
                        <div
                          key={i}
                          className="group w-full overflow-hidden rounded-lg border border-[#C9A962]/30 bg-[#000923]"
                        >
                          <img
                            src={imgSrc}
                            alt={`Project screenshot ${i + 1}`}
                            className="aspect-video w-full cursor-pointer bg-black/40 object-contain object-center p-2 transition-transform duration-500 group-hover:scale-105"
                            onClick={() => setEnlargedImage(imgSrc)}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div className="space-y-4 border-t border-[#C9A962]/30 pt-6 pb-8">
                  <h3 className="text-xl font-semibold text-[#C9A962]">Links & Resources</h3>
                  <div className="flex flex-wrap gap-4">
                    {"viewLiveUrl" in selectedProject && selectedProject.viewLiveUrl && (
                      <a
                        href={selectedProject.viewLiveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded border border-[#C9A962] bg-[#C9A962]/10 px-6 py-2 text-[#C9A962] transition-colors hover:bg-[#C9A962]/20"
                      >
                        View Live
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {enlargedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
            onClick={() => setEnlargedImage(null)}
          >
            <button
              onClick={() => setEnlargedImage(null)}
              className="absolute top-4 right-4 z-[101] p-2 text-white/70 transition-colors hover:text-white"
            >
              <X className="h-8 w-8" />
            </button>
            <motion.img
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              src={enlargedImage}
              alt="Enlarged view"
              className="max-h-[90vh] max-w-full cursor-default rounded-md border border-white/10 object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
