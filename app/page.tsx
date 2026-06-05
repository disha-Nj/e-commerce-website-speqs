import { Hero } from "@/components/home/Hero";
import { FeatureStrip } from "@/components/home/FeatureStrip";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { Testimonials } from "@/components/home/Testimonials";
import { fetchProducts } from "@/lib/products-service";

export default async function HomePage() {
  const products = await fetchProducts();

  return (
    <>
      <Hero />
      <FeatureStrip />
      <FeaturedProducts products={products} />
      <Testimonials />
    </>
  );
}
