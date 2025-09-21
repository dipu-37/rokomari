"use client";

import NewlyReleasedProducts from "@/Component/Page/product-carousel";
import { useSearchParams } from "next/navigation";


export default function ProductsPage() {
  const searchParams = useSearchParams();
  const searchTerm = searchParams.get("searchTerm") || "";
  const category = searchParams.get("category") || "";

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Products</h1>

     
      <NewlyReleasedProducts searchTerm={searchTerm} category={category} />
    </div>
  );
}
