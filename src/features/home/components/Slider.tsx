"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import homeSliderImg from "../../../assets/images/home-slider-1.png";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Slider() {
  return (
    <>
      <section className="relative">
        <Swiper
          modules={[Navigation, Pagination]}
          navigation={{ prevEl: ".custom-prev", nextEl: ".custom-next" }}
          pagination={{ clickable: true }}
        >
          <SwiperSlide>
            <div
              style={{
                backgroundImage: `url(${homeSliderImg.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className={`h-100 flex items-center justify-center`}
            >
              <div className="overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                <div className="container h-full content-center">
                  <h2 className="text-white text-3xl font-bold mb-4 max-w-96">
                    Fresh Products Delivered to your Door
                  </h2>
                  <p>Get 20% off your first order</p>

                  <div className="mt-4">
                    <Link
                      href={"/products"}
                      className="btn bg-white border-2 border-white/50 text-green-500 hover:scale-105 transition-transform duration-200"
                    >
                      Shop Now
                    </Link>

                    <Link
                      href={"/deals"}
                      className="btn bg-transparent border-2 border-white/50 text-white ml-2 hover:scale-105 transition-transform duration-200"
                    >
                      View Deals
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              style={{
                backgroundImage: `url(${homeSliderImg.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className={`h-100 flex items-center justify-center`}
            >
              <div className="overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                <div className="container h-full content-center">
                  <h2 className="text-white text-3xl font-bold mb-4 max-w-96">
                    Premium Quality Gauranteed
                  </h2>
                  <p>Fresh from the farms to your table</p>

                  <div className="mt-4">
                    <Link
                      href={"/products"}
                      className="btn bg-white border-2 border-white/50 text-blue-500 hover:scale-105 transition-transform duration-200"
                    >
                      Shop Now
                    </Link>

                    <Link
                      href={"/deals"}
                      className="btn bg-transparent border-2 border-white/50 text-white ml-2 hover:scale-105 transition-transform duration-200"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <SwiperSlide>
            <div
              style={{
                backgroundImage: `url(${homeSliderImg.src})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
              className={`h-100 flex items-center justify-center`}
            >
              <div className="overlay py-20 text-white p-4 w-full h-full bg-linear-to-r from-green-500/90 to-green-400/50">
                <div className="container h-full content-center">
                  <h2 className="text-white text-3xl font-bold mb-4 max-w-96">
                    Fast & Free Delivery
                  </h2>
                  <p>Same day delivery available</p>

                  <div className="mt-4">
                    <Link
                      href={"/products"}
                      className="btn bg-white border-2 border-white/50 text-purple-500 hover:scale-105 transition-transform duration-200"
                    >
                      Order Now
                    </Link>

                    <Link
                      href={"/deals"}
                      className="btn bg-transparent border-2 border-white/50 text-white ml-2 hover:scale-105 transition-transform duration-200"
                    >
                      Delivery Info
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>

          <button className="custom-prev absolute left-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 text-green-500 rounded-full w-12 h-12 flex items-center justify-center hover:bg-white hover:scale-105 transition-all duration-200">
            <FontAwesomeIcon icon={faChevronLeft} className="text-lg" />
          </button>
          <button className="custom-next absolute right-4 top-1/2 -translate-y-1/2 z-10 cursor-pointer bg-white/90 text-green-500 w-12 h-12 rounded-full flex items-center justify-center hover:bg-white hover:scale-105 transition-all duration-200">
            <FontAwesomeIcon icon={faChevronRight} className="text-lg" />
          </button>
        </Swiper>
      </section>
    </>
  );
}
