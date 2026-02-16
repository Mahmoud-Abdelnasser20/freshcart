import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function NotFoundPage() {
  return (
    <>
      <div className="container mx-auto">
        <div className="flex flex-col justify-center items-center w-full h-72">
          <h2 className="text-8xl text-primary-600 font-bold py-3">404</h2>
          <h3 className="text-xl font-semibold text-gray-800">
            Oops! Nothing here
          </h3>
          <p className="text-gray-500">
            Looks like this page went out of stock! Don't worry, there's plenty
            more fresh content to explore.
          </p>
          <Link href={"/"}>
            <button className="btn bg-primary-600 text-white flex items-center gap-3 my-3 hover:bg-primary-600/90 transition-colors duration-200">
              <FontAwesomeIcon icon={faArrowLeft} />
              Go back to homepage
            </button>
          </Link>
        </div>
      </div>
    </>
  );
}
