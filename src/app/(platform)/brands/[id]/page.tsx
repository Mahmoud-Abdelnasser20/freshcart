import { getBrandById } from "@/src/features/brands/server/brands.actions";
import ProductCard from "@/src/features/products/components/ProductCard";
import { getProductByBrand } from "@/src/features/products/server/products.actions";

export default async function SingleCategoryScreen({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [brandResponse, productsResponse] = await Promise.all([
    getBrandById({ id: id }),
    getProductByBrand({ brandId: id }),
  ]);
  const brand = brandResponse.data;
  return (
    <section className="py-10">
      <div className="container mx-auto">
        <div className="flex items-center gap-3 my-8">
          <div className="h-8 w-1.5 bg-linear-to-b from-primary-500 to-primary-700 rounded-full"></div>
          <h2 className="text-3xl font-bold text-gray-800">{brand.name}</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {productsResponse.data.map((product) => (
            <ProductCard key={product._id} info={product}></ProductCard>
          ))}
        </div>
      </div>
    </section>
  );
}
