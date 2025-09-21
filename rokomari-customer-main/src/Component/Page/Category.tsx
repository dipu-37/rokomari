"use client"

import { QrCode, Utensils, TreePine, Trash2, User, ChevronLeft, ChevronRight } from "lucide-react"
import { useRef, useState, useEffect } from "react"

const navigationItems = [
  { icon: QrCode, text: "বই", id: "qr" },
  { icon: QrCode, text: "একাডেমিক বই", id: "qr2" },
  { icon: QrCode, text: "বাংলা বই", id: "qr3" },
  { icon: QrCode, text: "আরবি বই", id: "qr4" },
  { icon: QrCode, text: "জেনারেল বই", id: "qr5" },
  { icon: QrCode, text: "লেখক", id: "qr6" },
  {
    icon: ({ className }: { className?: string }) => (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M2 18h1.4c1.3 0 2.5-.6 3.3-1.7l6.1-8.6c.7-1.1 2-1.7 3.3-1.7H22" />
        <path d="m18 2 4 4-4 4" />
        <path d="m2 6 4-4 4 4" />
      </svg>
    ),
    text: "জুতা",
    id: "shoes",
  },
  { icon: Utensils, text: "রেস্তোরাঁ একাউন্টিং", id: "restaurant" },
  { icon: TreePine, text: "গাছের খোঁজ", id: "tree" },
  { icon: Trash2, text: "রেসাইক্লিং ইউনিট", id: "recycling" },
  { icon: User, text: "শহর ব্যাংক", id: "bank" },
]

export default function CategoryPage() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [showLeftArrow, setShowLeftArrow] = useState(false)
  const [showRightArrow, setShowRightArrow] = useState(false)

  const checkScrollPosition = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setShowLeftArrow(scrollLeft > 0)
      setShowRightArrow(scrollLeft + clientWidth < scrollWidth - 1)
    }
  }

  useEffect(() => {
    checkScrollPosition()
    const handleResize = () => checkScrollPosition()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      const width = scrollContainerRef.current.clientWidth * 0.7 // scroll 70% of container
      scrollContainerRef.current.scrollBy({ left: -width, behavior: "smooth" })
    }
  }

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      const width = scrollContainerRef.current.clientWidth * 0.7
      scrollContainerRef.current.scrollBy({ left: width, behavior: "smooth" })
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <div className="flex items-center gap-2 md:gap-3 relative">
        {showLeftArrow && (
          <button
            onClick={scrollLeft}
            className="absolute  left-0 z-10 w-8 h-8 md:w-6 md:h-6 bg-white rounded-full shadow hidden sm:flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          ref={scrollContainerRef}
          className="flex gap-2 md:gap-3 overflow-x-auto scroll-smooth scrollbar-hide px-2 md:px-0"
          onScroll={checkScrollPosition}
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {navigationItems.map((item) => {
            const IconComponent = item.icon
            return (
              <div
                key={item.id}
                className="flex items-center gap-2 md:gap-3 bg-card border border-blue-500 rounded-lg px-3 py-2 md:px-4 md:py-3 min-w-max cursor-pointer hover:shadow-md transition-all duration-200 hover:bg-accent/5"
              >
                <IconComponent className="w-4 h-4 md:w-5 md:h-5 text-primary flex-shrink-0" />
                <span className="text-xs md:text-sm font-medium whitespace-nowrap">{item.text}</span>
              </div>
            )
          })}
        </div>

        {showRightArrow && (
          <button
            onClick={scrollRight}
            className="absolute right-0 z-10 w-8 h-8 md:w-6 md:h-6 bg-white rounded-full shadow hidden sm:flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  )
}
