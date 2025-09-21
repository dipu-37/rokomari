"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { useGetProductsQuery } from "@/redux/featured/product/productSlice";
import { Product } from "@/types/product";

interface NewlyReleasedProductsProps {
  searchTerm?: string;
  category?: string;
}
// Sample Products (RTK Query থেকে আসা structure অনুযায়ী)
// const sampleProducts: Product[] = [
//   {
//     _id: "68ca816c0db76b3af16c3928",
//     featuredImg: "https://res.cloudinary.com/dsbfunie5/image/upload/v1758101868/zivscy460nr-1758101859187-alfons-morales-ylswjsy7stw-unsplash-jpg.jpg",
//     inStock: true,
//     description: {
//       name: "Gaming Laptop 16GB RAM",
//       slug: "gaming-laptop-16gb-ram",
//       unit: "1 pcs",
//       status: "publish",
//     },
//     productInfo: {
//       price: 1200,
//       salePrice: 1100,
//       quantity: 20,
//       discount: 50,
//       createdAt: "2025-09-17T09:37:48.172Z",
//       updatedAt: "2025-09-17T09:37:48.172Z",
//     },
//   },
//   {
//     _id: "68ca816c0db76b3af16c3929",
//     featuredImg: "https://res.cloudinary.com/dsbfunie5/image/upload/v1758101869/example2.jpg",
//     inStock: false,
//     description: {
//       name: "Wireless Headphones",
//       slug: "wireless-headphones",
//       unit: "1 pcs",
//       status: "publish",
//     },
//     productInfo: {
//       price: 200,
//       salePrice: 180,
//       quantity: 0,
//       discount: 10,
//       createdAt: "2025-09-15T10:20:00.000Z",
//       updatedAt: "2025-09-18T11:00:00.000Z",
//     },
//   },
//   {
//     _id: "68ca816c0db76b3af16c3930",
//     featuredImg: "https://res.cloudinary.com/dsbfunie5/image/upload/v1758101870/example3.jpg",
//     inStock: true,
//     description: {
//       name: "Mechanical Keyboard",
//       slug: "mechanical-keyboard",
//       unit: "1 pcs",
//       status: "publish",
//     },
//     productInfo: {
//       price: 150,
//       salePrice: 140,
//       quantity: 12,
//       discount: 7,
//       createdAt: "2025-09-10T08:00:00.000Z",
//       updatedAt: "2025-09-12T09:30:00.000Z",
//     },
//   },
// ];

export default function NewlyReleasedProducts({
  searchTerm = "",
  category = "",
}: NewlyReleasedProductsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  console.log(searchTerm);
  // 🔹 API call with searchTerm & category
  const {
    data: products,
    isLoading,
    isError,
  } = useGetProductsQuery({ searchTerm, category });
  console.log(products);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const scrollAmount = 300;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    });
  };

  if (isLoading) return <div>Loading...</div>;
  if (isError || !products?.length) return <div>No Products Found</div>;

  return (
    <div className="rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-gray-800">
          Newly Released Products
        </h2>
        <Button
          variant="outline"
          size="sm"
          className="text-blue-500 border-blue-500 hover:bg-blue-50 bg-transparent"
        >
          See all
        </Button>
      </div>

      <div className="relative">
        <Button
          variant="outline"
          size="icon"
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white shadow-md hover:bg-gray-50"
          onClick={() => scroll("left")}
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>

        <Button
          variant="outline"
          size="icon"
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white shadow-md hover:bg-gray-50"
          onClick={() => scroll("right")}
        >
          <ChevronRight className="h-4 w-4" />
        </Button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth no-scrollbar py-2"
        >
          {products.map((product: Product) => (
            <Card
              key={product._id}
              className="relative flex-shrink-0 w-[180px] h-[320px] group"
            >
              {/* Discount Badge */}
              {product.productInfo.discount > 0 && (
                <div className="absolute top-2 left-2 z-10">
                  <div className="bg-red-500 text-white rounded-full p-4 px-5 flex items-center justify-center text-xs font-bold">
                    <div className="text-center">
                      <div>{product.productInfo.discount}%</div>
                      <div className="text-[10px]">OFF</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Hover Buttons */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center gap-2 transition-opacity z-0">
                {/* <Link href={`/product/${product.description.slug}`}> */}
                <Link href={`/product/${product._id}`}>
                  <Button
                    size="sm"
                    className="bg-white text-gray-800 hover:bg-gray-100 w-28"
                  >
                    View Details
                  </Button>
                </Link>
                <Button
                  size="sm"
                  className="bg-blue-600 text-white hover:bg-blue-700 w-28"
                >
                  Add to Cart
                </Button>
              </div>

              {/* Product Image */}
              <div className="h-[180px] w-[180px] bg-gray-100 overflow-hidden flex-shrink-0">
                <Image
                  src={
                    product.featuredImg.startsWith("http")
                      ? product.featuredImg
                      : `/uploads/${product.featuredImg}`
                  }
                  alt={product.description.name}
                  width={180}
                  height={180} 
                  className="object-cover w-full h-full"
                  unoptimized
                />
              </div>

              {/* Product Info */}
              <div className="flex flex-col mt-2 px-2 justify-between">
                <div>
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight">
                    {product.description.name}
                  </h3>
                </div>

                <div className="flex items-center gap-1">
                  <div
                    className={`w-2 h-2 rounded-full ${
                      product.inStock ? "bg-green-500" : "bg-red-500"
                    }`}
                  ></div>
                  <span
                    className={`text-xs font-medium ${
                      product.inStock ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {product.inStock ? "In Stock" : "Out of Stock"}
                  </span>
                </div>

                <div className="flex gap-2 mt-1">
                  <div className="text-sm font-bold text-gray-900">
                    ৳
                    {product.productInfo.salePrice || product.productInfo.price}
                  </div>
                  {product.productInfo.salePrice && (
                    <div className="text-xs text-gray-500 line-through">
                      ৳{product.productInfo.price}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
