"use client";

import { useParams } from "next/navigation";
import BookCoverCard from "./BookCoverCard";
import ProductDetails from "./ProductDetails";
import RelatedBooks from "./RelatedBooks";


const relatedBooksData = [
  {
    id: 1,
    title: "নীরব অভিমান রাসূল...",
    author: "মাওলানা মুহাম্মদ নূর...",
    cover: "/bengali-book-cover-yellow.jpg",
    bgColor: "bg-yellow-200",
    stars: 5,
    reviews: 53,
    price: 350,
    originalPrice: 700,
    description:
      "নীরব অভিমান রাসূল (সা.) এর জীবনী ও শিক্ষামূলক কাহিনী সংক্ষেপে উপস্থাপন করা হয়েছে।",
  },
  {
    id: 2,
    title: "জীবন ও কর্ম: উমর ই...",
    author: "ড. আলী মুহাম্মদ সাল্লাবী",
    cover: "/bengali-book-cover-orange.jpg",
    bgColor: "bg-orange-200",
    stars: 5,
    reviews: 19,
    price: 400,
    originalPrice: 800,
    description:
      "উমর ই (রা.) এর জীবন ও কাজের গুরুত্বপূর্ণ দিকগুলো বিশদভাবে বিশ্লেষণ করা হয়েছে।",
  },
  {
    id: 3,
    title: "উম্মুল মু'মিনীন হযর...",
    author: "মাওলানা মুহাম্মদ আজহার...",
    cover: "/bengali-book-cover-red.jpg",
    bgColor: "bg-red-200",
    stars: 5,
    reviews: 7,
    price: 100,
    originalPrice: 200,
    description:
      "উম্মুল মু'মিনীন হযরত আয়েশা (রা.) এর জীবনী ও গুরুত্বপূর্ণ ঘটনাবলি সংক্ষেপে।",
  },
  {
    id: 4,
    title: "সাহাবায়ে কেরামের জী...",
    author: "ড. আব্দুর রহমান রাফা...",
    cover: "/bengali-book-cover-gray.jpg",
    bgColor: "bg-gray-200",
    stars: 5,
    reviews: 8,
    price: 500,
    originalPrice: 1000,
    description:
      "সাহাবায়ে কেরামের জীবনী, ত্যাগ ও অবদান নিয়ে সংক্ষিপ্ত বর্ণনা।",
  },
];

const mainBook = {
  id: 0,
  title: "হযরত মা ফাতেমা (রাঃ) জীবনী",
  author: "মাওলানা মোহাম্মদ আলী",
  cover: "/book-cover.png",
  stars: 5,
  reviews: 9,
  price: 100,
  originalPrice: 200,
  discount: 50,
  description:
    "হযরত মা ফাতেমা (রাঃ) এর জীবনী, গুরুত্বপূর্ণ ঘটনা ও শিক্ষামূলক তথ্য সংক্ষেপে উপস্থাপন করা হয়েছে।",
};

export default function BookProductPage() {
  const { id } = useParams();
  console.log(id)
  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Product */}
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
            <BookCoverCard book={mainBook} />

            {/* Product details + offer notices */}
            <div className="flex flex-col">
              <ProductDetails
                title={mainBook.title + " (হার্ডকভার)"}
                author={mainBook.author}
                category="নবী-রাসূল, সাহাবা, তাহরীক ও জীবনী-আত্মজীবনী"
                price={mainBook.price}
                originalPrice={mainBook.originalPrice}
                discount={mainBook.discount}
                ratings={mainBook.stars}
                reviews={mainBook.reviews}
                inStock={true}
                stockCount={4}
                description={mainBook.description}
              />

             
            </div>
          </div>

          {/* Related Books Sidebar */}
          <RelatedBooks books={relatedBooksData} />
        </div>
      </div>
    </div>
  );
}
