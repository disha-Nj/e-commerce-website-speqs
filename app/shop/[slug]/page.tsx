import { notFound } from "next/navigation";
import { fetchProductBySlug, fetchRelatedProducts, fetchProducts } from "@/lib/products-service";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const products = await fetchProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) return { title: "Product Not Found — SPEQS" };
  return {
    title: `${product.name} — SPEQS`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await fetchProductBySlug(slug);
  if (!product) notFound();

  const related = await fetchRelatedProducts(slug);

  return (
    <div className="px-6 py-12">
      <div className="mx-auto max-w-7xl">
        <ProductDetail product={product} />

        <section className="mt-20">
          <h2 className="mb-8 font-[family-name:var(--font-cormorant)] text-3xl text-text-primary">
            You May Also Like
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
