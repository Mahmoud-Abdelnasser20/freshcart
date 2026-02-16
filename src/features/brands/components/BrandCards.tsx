import Link from "next/link";
import Image from "next/image";
import { getAllBrands } from "../server/brands.actions";

export default async function BrandCards() {
  const brands = await getAllBrands();

  return (
    <>
      <section id="categories" className="py-10">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center gap-3 my-8">
              <div className="h-8 w-1.5 bg-linear-to-b from-primary-500 to-primary-700 rounded-full"></div>
              <h2 className="text-3xl font-bold text-gray-800">
                Shop by <span className="text-primary-600">Brand</span>
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {brands.data.map((brand) => (
              <Link
                href={`/brands/${brand._id}`}
                key={brand._id}
                className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-lg transition-shadow group cursor-pointer"
              >
                <div className="h-36 w-36 flex items-center justify-center mx-auto">
                  <Image
                    width={300}
                    height={450}
                    src={brand.image}
                    alt={brand.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <h3 className="font-medium">{brand.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
