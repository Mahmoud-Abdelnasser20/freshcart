"use client";

import { faArrowRight, faFire } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function DealsBanner() {
  return (
    <div className="container py-10">
      <div className="flex flex-col md:flex-row gap-6 p-8">
        <div className="relative flex-1 p-8 rounded-3xl bg-linear-to-br from-emerald-500 to-emerald-600 text-white overflow-hidden shadow-lg">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold mb-6">
              <FontAwesomeIcon icon={faFire} className="text-orange-400" />
              <span>Deal of the Day</span>
            </div>

            <h2 className="text-3xl font-bold mb-2">Fresh Organic Fruits</h2>
            <p className="text-sm opacity-90 mb-8">
              Get up to 40% off on selected organic fruits
            </p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-4xl font-extrabold tracking-tight">
                40% OFF
              </span>
              <span className="text-sm font-medium opacity-90">
                Use code: <span className="font-bold">ORGANIC40</span>
              </span>
            </div>
            <Link href={"/products"}>
              <button className="flex items-center gap-2 px-6 py-3 bg-white text-primary-600 rounded-full font-bold hover:bg-gray-100 transition-colors">
                Shop Now <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </Link>
          </div>
        </div>

        <div className="relative flex-1 p-8 rounded-3xl bg-linear-to-br from-orange-400 to-orange-600 text-white overflow-hidden shadow-lg">
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-xs font-semibold mb-6">
              <span>✨</span>
              <span>New Arrivals</span>
            </div>

            <h2 className="text-3xl font-bold mb-2">Exotic Vegetables</h2>
            <p className="text-sm opacity-90 mb-8">
              Discover our latest collection of premium vegetables
            </p>

            <div className="flex items-baseline gap-3 mb-8">
              <span className="text-4xl font-extrabold tracking-tight">
                25% OFF
              </span>
              <span className="text-sm font-medium opacity-90">
                Use code: <span className="font-bold">FRESH25</span>
              </span>
            </div>
            <Link href={"/products"}>
              <button className="flex items-center gap-2 px-6 py-3 bg-white text-orange-500 rounded-full font-bold hover:bg-gray-100 transition-colors">
                Explore Now <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
