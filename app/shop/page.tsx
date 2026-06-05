import { ShopContent } from "@/components/shop/ShopContent";
import { fetchProducts } from "@/lib/products-service";

export const metadata = {
  title: "Shop — SPEQS",
  description: "Browse our collection of premium eyewear frames.",
};

export default async function ShopPage() {
  const products = await fetchProducts();

  return (
    <div className="px-6 py-12">
      <ShopContent products={products} />
    </div>
  );
}
