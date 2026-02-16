import {
  faFacebookF,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faClock,
  faEnvelope,
  faHeadset,
  faLocationDot,
  faPaperPlane,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ContactPage() {
  return (
    <>
      <div className="container p-3 flex flex-col lg:flex-row gap-6">
        <div className="lg:w-1/4 w-full">
          <div className="flex flex-col gap-3">
            <div className="p-3 shadow w-full flex gap-3 rounded-xl">
              <div className="w-12 h-12 bg-green-100 flex justify-center items-center rounded-xl text-primary-600 p-3">
                <FontAwesomeIcon icon={faPhone} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-lg text-gray-800">Phone</span>
                <span className="text-sm text-gray-500">
                  Mon-Fri from 8am to 6pm
                </span>
                <a
                  href="tel:+1 (800) 123-4567"
                  className="text-primary-600 hover:underline"
                >
                  +1 (800) 123-4567
                </a>
              </div>
            </div>

            <div className="p-3 shadow w-full flex gap-3 rounded-xl">
              <div className="w-12 h-12 bg-green-100 flex justify-center items-center rounded-xl text-primary-600 p-3">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-lg text-gray-800">Email</span>
                <span className="text-sm text-gray-500">
                  We'll respond within 24 hours
                </span>
                <a
                  href="mailto:support@freshcart.com"
                  className="text-primary-600 hover:underline"
                >
                  support@freshcart.com
                </a>
              </div>
            </div>

            <div className="p-3 shadow w-full flex gap-3 rounded-xl">
              <div className="w-12 h-12 bg-green-100 flex justify-center items-center rounded-xl text-primary-600 p-3">
                <FontAwesomeIcon icon={faLocationDot} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-lg text-gray-800">Office</span>
                <span className="text-sm text-gray-500">
                  123 Commerce Street New York, NY 10001 United States
                </span>
              </div>
            </div>

            <div className="p-3 shadow w-full flex gap-3 rounded-xl">
              <div className="w-12 h-12 bg-green-100 flex justify-center items-center rounded-xl text-primary-600 p-3">
                <FontAwesomeIcon icon={faClock} />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-lg text-gray-800">Business Hours</span>
                <span className="text-sm text-gray-500">
                  Monday - Friday: 8am - 6pm <br /> Saturday: 9am - 4pm <br />{" "}
                  Sunday: Closed
                </span>
              </div>
            </div>

            <div className="p-3 shadow w-full flex gap-3 rounded-xl">
              <div className="flex flex-col gap-2">
                <span className="text-lg text-gray-800">Follow Us</span>
                <ul className="flex gap-3">
                  <li>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-green-500 hover:text-white transition-colors duration-200 cursor-pointer">
                      <FontAwesomeIcon icon={faFacebookF} />
                    </div>
                  </li>
                  <li>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-green-500 hover:text-white transition-colors duration-200 cursor-pointer">
                      <FontAwesomeIcon icon={faTwitter} />
                    </div>
                  </li>
                  <li>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-green-500 hover:text-white transition-colors duration-200 cursor-pointer">
                      <FontAwesomeIcon icon={faInstagram} />
                    </div>
                  </li>
                  <li>
                    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 text-gray-500 hover:bg-green-500 hover:text-white transition-colors duration-200 cursor-pointer">
                      <FontAwesomeIcon icon={faLinkedin} />
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:w-3/4 w-full">
          <form className="p-4 rounded-xl shadow">
            <div className="flex gap-3">
              <div className="w-12 h-12 bg-green-100 flex justify-center items-center rounded-xl text-primary-600 p-3">
                <FontAwesomeIcon icon={faHeadset} />
              </div>
              <div className="flex flex-col">
                <h2 className="text-xl text-gray-800 font-bold">
                  Send us a message
                </h2>
                <span className="text-gray-500">
                  Fill out the form and we'll get back to you
                </span>
              </div>
            </div>

            <div className="py-3 flex flex-col gap-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="flex flex-col">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="form-control"
                    id="name"
                    required
                  />
                </div>

                <div className="flex flex-col">
                  <label htmlFor="email">E-Mail Address</label>
                  <input
                    type="text"
                    placeholder="john@example.com"
                    className="form-control"
                    id="email"
                    required
                  />
                </div>
              </div>

              <div className="flex flex-col">
                <label htmlFor="subject">Subject</label>
                <select name="subject" id="subject" className="form-control" defaultValue={"0"} required>
                  <option value="0" disabled>Select a Subject</option>
                  <option value="1">General Inquiry</option>
                  <option value="2">Order Support</option>
                  <option value="3">Shipping Question</option>
                  <option value="4">Returns & Refunds</option>
                  <option value="5">Product Information</option>
                  <option value="6">Feedback & Suggestions</option>
                  <option value="7">Other</option>
                </select>
              </div>

              <div className="flex flex-col">
                <label htmlFor="message">Message</label>
                <textarea name="message" id="message" placeholder="How can we help you?" className="resize-none form-control h-32" required></textarea>
              </div>

              
            </div>
            <button className="btn bg-primary-600 text-white hover:bg-primary-600/90"><FontAwesomeIcon icon={faPaperPlane} type="submit"/> Send Message</button>
          </form>
        </div>
      </div>
    </>
  );
}
