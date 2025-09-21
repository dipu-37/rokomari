"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"
import RelatedBookItem from "./RelatedBookItem"

interface Book {
    id: number
    title: string
    author: string
    cover: string
    bgColor: string
    stars: number
    reviews: number
    price: number
    originalPrice?: number
}

interface RelatedBooksProps {
    books: Book[]
    booksPerPage?: number
}

export default function RelatedBooks({ books, booksPerPage = 4 }: RelatedBooksProps) {
    const [currentPage, setCurrentPage] = useState(1)
    const totalPages = Math.ceil(books.length / booksPerPage)

    const startIndex = (currentPage - 1) * booksPerPage
    const endIndex = startIndex + booksPerPage
    const currentBooks = books.slice(startIndex, endIndex)

    return (
        <div className="space-y-1"> {/* space komiye dilam */}
            <h3 className="text-lg font-semibold text-gray-900">এ জাতীয় আরো বই দেখুন</h3>
            <div className="space-y-1">
                {currentBooks.map((book) => (
                    <RelatedBookItem key={book.id} book={book} />
                ))}
            </div>

            <div className="flex justify-center gap-2"> 
                <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 p-0 bg-transparent"
                    onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
                    disabled={currentPage === 1}
                >
                    <ChevronLeft className="w-4 h-4" />
                </Button>
                <span className="text-sm flex items-center">{currentPage} / {totalPages}</span>
                <Button
                    variant="outline"
                    size="sm"
                    className="w-8 h-8 p-0 bg-transparent"
                    onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
                    disabled={currentPage === totalPages}
                >
                    <ChevronRight className="w-4 h-4" />
                </Button>
            </div>
        </div>
    )
}
