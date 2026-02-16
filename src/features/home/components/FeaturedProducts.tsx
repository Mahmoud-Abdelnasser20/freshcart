import ProductCard from "../../products/components/ProductCard";
import { getAllProducts } from "../../products/server/products.actions";

export default async function FeaturedProducts() {
    const response = await getAllProducts();
  return (
    <>
    <section className="py-10" id="featured-products">
        <div className="container mx-auto">
            <div className="flex items-center gap-3 my-8">
                <div className="h-8 w-1.5 bg-linear-to-b from-primary-500 to-primary-700 rounded-full"></div>
                <h2 className="text-3xl font-bold text-gray-800">
                    Featured <span className="text-primary-600">Products</span>
                </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                {
                    response.data.map((product) => <ProductCard key={product._id} info={product}></ProductCard>)
                }
            </div>
        </div>
    </section>
    </>
  )
}
