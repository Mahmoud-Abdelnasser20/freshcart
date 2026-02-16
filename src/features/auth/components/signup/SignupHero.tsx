import {
  faShieldHalved,
  faStar,
  faTruckFast,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import reviewAuthorImg from "../../../../assets/images/review-author.png";

export default function SignupHero() {
  return (
    <div className="py-10">
      <h1 className="text-4xl font-bold">
        Welcome to <span className="text-primary-600">Freshcart</span>
      </h1>
      <p className="text-xl mt-2 mb-4">
        Join thousands of happy customers who enjoy fresh groceries delivered
        right to their doorstep.
      </p>
      <ul className="*:flex *:items-start *:gap-4 space-y-6 my-8">
        <li>
          <div className="icon size-12 text-lg bg-primary-200 text-primary-600 rounded-full flex justify-center items-center mt-1">
            <FontAwesomeIcon icon={faStar} />
          </div>
          <div className="content">
            <h2 className="text-lg font-semibold">Premium Quality</h2>
            <p className="text-gray-600">
              Premium Quality Products Sourced From Trusted Suppliers.
            </p>
          </div>
        </li>

        <li>
          <div className="icon size-12 text-lg bg-primary-200 text-primary-600 rounded-full flex justify-center items-center mt-1">
            <FontAwesomeIcon icon={faTruckFast} />
          </div>
          <div className="content">
            <h2 className="text-lg font-semibold">Fast Delivery</h2>
            <p className="text-gray-600">
              Same-day Delivery Available In Most Areas.
            </p>
          </div>
        </li>

        <li>
          <div className="icon size-12 text-lg bg-primary-200 text-primary-600 rounded-full flex justify-center items-center mt-1">
            <FontAwesomeIcon icon={faShieldHalved} />
          </div>
          <div className="content">
            <h2 className="text-lg font-semibold">Secure Shopping</h2>
            <p className="text-gray-600">
              Your Data And Payments Are Completely Secure.
            </p>
          </div>
        </li>
      </ul>

      <div className="review bg-white shadow-sm p-4 rounded-md">
        <div className="author flex items-center gap-4 mb-4">
          <Image
            src={reviewAuthorImg}
            alt="Review Author"
            className="size-12 rounded-full"
          />
          <div>
            <h3>Sarah Johnson</h3>
            <div className="rating *:text-yellow-300">
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
              <FontAwesomeIcon icon={faStar} />
            </div>
          </div>
        </div>
        <blockquote>
          <p className="italic text-gray-600">
            "Freshcart has transformed my shopping experience. The quality of
            the products is outstanding, and the delivery is always on time.
            Highly recommend!"
          </p>
        </blockquote>
      </div>
    </div>
  );
}
