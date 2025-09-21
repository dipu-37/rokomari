"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import { ChevronDown } from "lucide-react"

export interface Book {
  id: number
  title: string
  author: string
  cover: string
  bgColor?: string
  stars: number
  reviews: number
  price: number
  originalPrice?: number
  discount?: number
}

interface BookCoverProps {
  book: Book
}

export default function BookCover({ book }: BookCoverProps) {
  return (
    <div className="space-y-4">
      <Card className={`relative overflow-hidden border-2 border-gray-200`}>
        <CardContent className="p-4">
          <div className="relative">
            {book.discount && (
              <Badge className="absolute -top-2 -left-2 z-10 bg-red-500 text-white rounded-full w-12 h-12 flex items-center justify-center text-sm font-bold">
                {book.discount}%
              </Badge>
            )}
            <Image
              src={book.cover}
              alt={book.title}
              width={210}
              height={160}
              className="w-full h-auto object-cover rounded"
            />
          </div>
        </CardContent>
      </Card>

      <div className="flex items-center justify-center gap-2 bg-gray-100 rounded-lg border p-3 cursor-pointer hover:bg-gray-200">
        <span className="text-sm text-gray-700 font-medium">Want to read</span>
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </div>
    </div>
  )
}
