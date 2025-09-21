"use client"

import BookProductPage from "@/Component/Page/BookProductPage";
import InfoButtons from "@/Component/Page/InfoButtons";
import ProductCarousel from "@/Component/Page/product-carousel";
import ProductReviewPage from "@/Component/Page/ProductReviewPage";

export default function ProductPage() {
  return (
    <div className="max-w-5xl mx-auto">
      <BookProductPage />
      <InfoButtons />
      <ProductCarousel />
      <ProductReviewPage />
    </div>
  );
}
