"use client" // 🔹 Client component, useRouter safe

import { Search, User, ShoppingCart, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { assets } from "../../assets/assets"
import Image from "next/image"
import { useState } from "react"
import { useRouter } from "next/navigation" // 🔹 Next.js App Router useRouter import

export default function NavBar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState("") 
  const router = useRouter() 

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen)
  const toggleSearch = () => setIsSearchOpen(!isSearchOpen)

  // 🔹 Search handler function
  const handleSearch = () => {
    if (searchTerm.trim()) {
      router.push(`/products?searchTerm=${encodeURIComponent(searchTerm.toLowerCase())}`);
      setSearchTerm("") // optional, clear input
      setIsSearchOpen(false) // close mobile search after submit
    }
  }

  return (
    <div className="w-full bg-white border-b">
      {/* Top utility bar - Hidden on mobile */}
      <div className="bg-gray-50 border-b border-gray-200 hidden md:block">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex justify-between items-center py-2 text-sm text-gray-600">
            <div className="flex items-center space-x-4">
              <span>বিনামূল্যে ডেলিভারি</span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden lg:inline">আমার অ্যাকাউন্ট</span>
              <span className="hidden lg:inline">অর্ডার ট্র্যাক</span>
              <span className="hidden xl:inline">কাস্টমার সার্ভিস</span>
              <span className="hidden xl:inline">হেল্প সেন্টার</span>
              <span className="hidden xl:inline">বই পড়ুন</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex items-center justify-between sm:py-3">
          {/* Logo */}
          <Link href={"/"} className="flex items-center">
            <Image src={assets.Logo} alt="logo" width={60} className="md:w-20" />
          </Link>

          {/* Desktop Search bar */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-4">
            <div className="relative w-full">
              <Input
                type="text"
                placeholder="Search books, electronics..."
                value={searchTerm} // 🔹 bind state
                onChange={(e) => setSearchTerm(e.target.value)} // 🔹 update state
                onKeyDown={(e) => e.key === "Enter" && handleSearch()} // 🔹 Enter key search
                className="w-full pl-5 pr-12 py-3 lg:py-5 border border-[#1897CE] rounded-full outline-none"
              />
              <div
                className="absolute pr-2 flex justify-center items-center h-full w-10 right-0 top-0 hover:bg-[#ffffff00] bg-[#ffffff00] rounded-r-full cursor-pointer"
                onClick={handleSearch} // 🔹 click icon search
              >
                <Search className="text-[#1897CE] w-6 lg:w-9" />
              </div>
            </div>
          </div>

          {/* Right side - Sign in and Cart */}
          <div className="flex items-center justify-between gap-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleSearch}
              className="md:hidden bg-zinc-100 rounded-full"
            >
              <Search className="w-10 text-black" />
            </Button>

            <div className="hidden sm:flex items-center space-x-2 text-gray-700">
              <User className="h-4 w-4 md:h-5 md:w-5" />
              <span className="text-sm md:text-base">Sign in</span>
            </div>
            <div className="sm:hidden">
              <User className="h-6 w-6 text-gray-700" />
            </div>

            <Link href={'/checkout'} className="relative">
              <ShoppingCart className="h-5 w-5 md:h-6 md:w-6 text-gray-700" />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 md:h-5 md:w-5 flex items-center justify-center">
                1
              </span>
            </Link>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={toggleMobileMenu} className="p-2">
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {isSearchOpen && (
          <div className="md:hidden pb-4">
            <div className="relative">
              <Input
                type="text"
                placeholder="Search books, electronics..."
                value={searchTerm} // 🔹 bind state
                onChange={(e) => setSearchTerm(e.target.value)} // 🔹 update state
                onKeyDown={(e) => e.key === "Enter" && handleSearch()} // 🔹 Enter key search
                className="w-full pl-5 pr-12 py-3 border border-[#1897CE] rounded-full outline-none"
              />
              <div
                className="absolute pr-2 flex justify-center items-center h-full w-10 right-0 top-0 bg-[#ffffff00] rounded-r-full cursor-pointer"
                onClick={handleSearch} // 🔹 click icon search
              >
                <Search className="text-[#1897CE] w-6" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Category navigation - Desktop */}
      <div className="border-b border-blue-200 hidden md:block">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-center items-center space-x-4 lg:space-x-8 py-3 text-sm overflow-x-auto">
            {/* 🔹 Category links unchanged */}
            {[
              "বই", "একাডেমিক বই", "বাংলা বই", "আরবি বই", "জেনারেল বই",
              "লেখক", "প্রকাশক", "বইমেলা", "প্রি-অর্ডার", "অর্গানিক", "স্টেশনারী"
            ].map((cat) => (
              <Link
                href={`/products?category=${encodeURIComponent(cat)}`} // 🔹 category filter
                key={cat}
                className="text-gray-700 hover:text-orange-600 cursor-pointer whitespace-nowrap"
              >
                {cat}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white z-50 fixed border-t w-full">
          {/* Mobile Category Navigation */}
          <div className="px-4 py-4">
            <div className="grid grid-cols-2 gap-3 text-sm">
              {[
                "বই", "একাডেমিক বই", "বাংলা বই", "আরবি বই", "জেনারেল বই",
                "লেখক", "প্রকাশক", "বইমেলা", "প্রি-অর্ডার", "অর্গানিক", "স্টেশনারী"
              ].map((cat) => (
                <Link
                  href={`/products?category=${encodeURIComponent(cat)}`} // 🔹 mobile category search
                  key={cat}
                  className="text-gray-700 hover:text-orange-600 cursor-pointer py-2"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {cat}
                </Link>
              ))}
            </div>
          </div>

          {/* Mobile Utility Links */}
          <div className="border-t px-4 py-4">
            <div className="space-y-3 text-sm text-gray-600">
              <div>আমার অ্যাকাউন্ট</div>
              <div>অর্ডার ট্র্যাক</div>
              <div>কাস্টমার সার্ভিস</div>
              <div>হেল্প সেন্টার</div>
              <div>বই পড়ুন</div>
              <div className="text-green-600 font-medium">বিনামূল্যে ডেলিভারি</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
