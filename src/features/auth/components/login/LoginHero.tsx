import Image from "next/image";
import loginHeroImg from "../../../../assets/images/login-hero.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faClock, faTruck } from "@fortawesome/free-solid-svg-icons";
import { faCircleQuestion } from "@fortawesome/free-regular-svg-icons";

export default function LoginHero() {
  return (
    <>
    <div>
        <div className="shadow-lg rounded-xl overflow-hidden my-2 mx-3">
            <Image src={loginHeroImg} alt="Login Hero"/>
        </div>
        <div className="py-3 px-4">
            <h2 className="text-center text-3xl font-bold">FreshCart - Your One-Stop Shop for Fresh Products</h2>
            <p className="text-center py-3">Join thousands of happy customers who trust FreshCart for their daily grocery needs.</p>
            <ul className="flex justify-center items-center gap-4 *:flex *:justify-center *:items-center *:gap-2">
                <li>
                    <FontAwesomeIcon icon={faTruck} className="text-green-600"/>
                    <span>Free Delivery</span>
                </li>
                <li>
                    <FontAwesomeIcon icon={faCircleQuestion} className="text-green-600"/>
                    <span>Secure Payment</span>
                </li>
                <li>
                    <FontAwesomeIcon icon={faClock} className="text-green-600"/>
                    <span>Free Delivery</span>
                </li>
            </ul>
        </div>
    </div>
    </>
  )
}
