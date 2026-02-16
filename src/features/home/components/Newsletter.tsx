import Rating from "@/src/components/ui/Ratings";
import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import {
  faArrowRight,
  faEnvelope,
  faLeaf,
  faMagic,
  faMobileScreenButton,
  faTag,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Newsletter() {
  return (
    <>
      <div className="max-w-6xl mx-auto p-0 font-sans">
        <div className="bg-[#f0f9f6] rounded-[2.5rem] overflow-hidden flex flex-col lg:flex-row items-stretch border border-emerald-100">
          <div className="flex-1 p-8 lg:p-14">
            <div className="flex items-center gap-3 mb-8">
              <div className="bg-[#00b37e] w-12 h-12 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                <FontAwesomeIcon icon={faEnvelope} className="text-xl" />
              </div>
              <div>
                <p className="text-[10px] font-bold tracking-widest text-emerald-800 uppercase">
                  Newsletter
                </p>
                <p className="text-sm text-slate-500">50,000+ subscribers</p>
              </div>
            </div>

            <h2 className="text-4xl lg:text-5xl font-black text-slate-900 leading-tight mb-4">
              Get the Freshest Updates <br />
              <span className="text-[#00b37e]">Delivered Free</span>
            </h2>

            <p className="text-slate-600 text-lg mb-8">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>

            <div className="flex flex-wrap gap-3 mb-10">
              <div className="grid grid-cols-3 w-full gap-2">
                <div className="bg-white shadow-sm rounded-full p-2 w-full flex items-center gap-2">
                  <FontAwesomeIcon icon={faLeaf} className="p-2 bg-green-500/30 text-sm rounded-full text-emerald-500"/>
                  <p className="text-xs font-bold">Fresh Pics Weekly</p>
                </div>
                <div className="bg-white shadow-sm rounded-full p-2 w-full flex items-center gap-2">
                  <FontAwesomeIcon icon={faTruck} className="p-2 bg-green-500/30 text-sm rounded-full text-emerald-500"/>
                  <p className="text-xs font-bold">Free Delivery Codes</p>
                </div>
                <div className="bg-white shadow-sm rounded-full p-2 w-full flex items-center gap-2">
                  <FontAwesomeIcon icon={faTag} className="p-2 bg-green-500/30 text-sm rounded-full text-emerald-500"/>
                  <p className="text-xs font-bold">Fresh Pics Weekly</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 px-6 py-4 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-slate-700"
              />
              <button className="bg-[#00b37e] hover:bg-[#009669] text-white font-bold px-8 py-4 rounded-2xl flex items-center justify-center gap-2 transition-colors group">
                Subscribe
                <FontAwesomeIcon
                  icon={faArrowRight}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </div>
            <p className="mt-4 text-xs text-slate-400 flex items-center gap-2">
              <FontAwesomeIcon icon={faMagic} className="text-yellow-500" />{" "}
              Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          <div className="lg:w-100 bg-[#1a1f26] m-4 lg:m-8 rounded-4xl p-8 lg:p-10 text-white flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-slate-800 border border-slate-700 rounded-full px-3 py-1 w-fit mb-6">
              <FontAwesomeIcon
                icon={faMobileScreenButton}
                className="text-[10px] text-emerald-400"
              />
              <span className="text-[10px] font-bold tracking-wider uppercase text-emerald-400">
                Mobile App
              </span>
            </div>

            <h3 className="text-3xl font-bold mb-4 leading-tight">
              Shop Faster on Our App
            </h3>
            <p className="text-slate-400 mb-8 leading-relaxed">
              Get app-exclusive deals & 15% off your first order.
            </p>

            <div className="flex flex-col gap-3 items-center py-3">
              <div className="flex items-center gap-3 w-full bg-gray-400/20 rounded-2xl p-4 border border-gray-300/30 cursor-pointer hover:bg-gray-200/30 hover:scale-105 transition-all duration-200">
                <FontAwesomeIcon icon={faApple} className="text-2xl" />
                <div className="flex flex-col">
                  <p className="text-xs text-gray-400">DOWNLOAD ON</p>
                  <h2 className="text-sm">App Store</h2>
                </div>
              </div>

              <div className="flex items-center gap-3 w-full bg-gray-400/20 rounded-2xl p-4 border border-gray-300/30 cursor-pointer hover:bg-gray-200/30 hover:scale-105 transition-all duration-200">
                <FontAwesomeIcon icon={faGooglePlay} className="text-xl ml-1" />
                <div className="flex flex-col">
                  <p className="text-xs text-gray-400">DOWNLOAD ON</p>
                  <h2 className="text-sm">Play Store</h2>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-2">
              <div className="flex text-yellow-400 text-xs gap-0.5">
                <Rating rating={5}></Rating>
              </div>
              <p className="text-sm font-medium text-slate-300">
                4.9 <span className="text-slate-500 mx-1">•</span> 100K+
                downloads
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
