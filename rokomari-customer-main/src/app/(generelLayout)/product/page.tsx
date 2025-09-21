import CategoryPage from "@/Component/Page/Category";
import LaptopSaleBanner from "@/Component/Page/LaptopSaleBanner";
import ProdCarousel from "@/Component/Page/prod-carousel";
import ProductCarousel from "@/Component/Page/product-carousel";
import TwoProductCarousel from "@/Component/Page/Two-Product-Carousel";

export default function ProductPage() {
  return (
    <div className="bg-[#F1F2F4]  ">
      <div className="sm:w-[80vw] w-[95vw] m-auto">
        <LaptopSaleBanner />
        <CategoryPage />
        {/* <ProductShowcase01  title="Recently Sold Products" products={products}/> */}
        <ProductCarousel />
        {/* <RokomariStyleGrid /> */}
        <ProdCarousel />
        <ProdCarousel />
        {/* <ProductShowcase01  title="Recently Sold Products" products={products}/>
      <ProductShowcase01  title="Recently Sold Products" products={products}/> */}

        <TwoProductCarousel title={"জেনারেল বই"} />
        <TwoProductCarousel title={"বাংলা বই"} />
        {/* <ThreeProductCarousel /> */}
      </div>
    </div>
  );
}
