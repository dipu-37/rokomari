"use client"

import { Button } from "@/components/ui/button"
import { Star, Heart, Share2, ShoppingCart, User } from "lucide-react"
import OfferNotices from "./OfferNotices"
import Link from "next/link"

interface ProductDetailsProps {
    title: string
    author: string
    category: string
    price: number
    originalPrice?: number
    discount?: number
    ratings: number
    reviews: number
    inStock: boolean
    stockCount?: number
    description?: string
}

export default function ProductDetails({
    title,
    author,
    category,
    price,
    originalPrice,
    discount,
    ratings,
    reviews,
    inStock,
    stockCount,
    description
}: ProductDetailsProps) {
    return (
        <div className="space-y-4">
            <div>
                <h1 className="text-xl font-bold text-gray-900 mb-2">{title}</h1>
                <p className="text-blue-600 mb-1 text-sm">
                    by <span className=" cursor-pointer">{author}</span>
                </p>

                <div className="mb-3">
                    <span className="text-sm text-gray-600">Category: </span>
                    <span className="text-blue-600 text-sm">{category}</span>
                </div>

                <div className="flex items-center gap-2 mb-1">
                    {[...Array(ratings)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-orange-400 text-orange-400" />
                    ))}
                    <span className="text-sm text-gray-600">| {reviews} Reviews</span>
                </div>


                {description && (
                    <div className="flex items-start gap-2 text-sm text-gray-700 leading-relaxed mb-2">
                        <User className="w-4 h-4 text-gray-500 mt-1" />
                        <span>{description}</span>
                    </div>
                )}
            </div>

            <div className="space-y-3">
                <div className="flex items-center gap-3">
                    {originalPrice && <span className="text-lg text-gray-500 line-through">TK. {originalPrice}</span>}
                    <span className="text-2xl font-bold text-gray-900">TK. {price}</span>
                    {discount && <span className="text-green-600 text-sm">You Save TK. {discount} (%)</span>}
                </div>

                <div className="flex items-center gap-2 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm font-medium">{inStock ? "In Stock" : "Out of Stock"}</span>
                    {stockCount && <span className="text-red-600 text-sm">(only {stockCount} copies left)</span>}
                </div>
                 <OfferNotices
                items={[
                  "৬০% পর্যন্ত ছাড় বাংলা-ইংরেজিশ্ স্টকে থাকা বিদেশি বইয়ে!",
                  "৫% এক্সট্রা ছাড় (SUPER5 কোডে) ও ন্যূনতম ৩০০৳ গিফট ভাউচার ৫০০৳+ অর্ডারে!",
                ]}
              />

                <div className="flex gap-3 pt-2">
                    <Button variant="outline" className="flex-1 border-blue-600 text-blue-600 hover:bg-blue-50 bg-transparent">
                        একটু পড়ে দেখুন
                    </Button>
                    <Link href={"/checkout"} className="flex gap-2 px-5 justify-center items-center rounded-full bg-blue-600 hover:bg-blue-700 text-white">
                        <ShoppingCart className="w-4 h-4 " />
                        Go To Cart →
                    </Link>
                </div>

                <div className="flex items-center justify-between pt-3 border-t">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-red-500 text-sm">
                        <Heart className="w-4 h-4" /> গ্রন্থের তালিকায় রাখুন
                    </button>
                    <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 text-sm">
                        <Share2 className="w-4 h-4" /> বন্ধুদের সাথে শেয়ার করুন
                    </button>
                </div>
            </div>
        </div>
    )
}
