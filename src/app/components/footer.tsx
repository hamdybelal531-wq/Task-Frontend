"use client";

import Image from "next/image";
import { Facebook, Twitter, Instagram, Linkedin } from "lucide-react";
import { FaWhatsapp, FaTelegramPlane } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="relative bg-[url('/images/footer.jpg')] text-white">
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#020202B3]"></div>

      {/* Content */}
      <div className="container m-auto xl:px-30 md:px-10 sm:px-6 px-5">
        <div className="relative z-10 md:max-w-4xl lg:max-w-6xl  px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Logo & Description */}
            <div className="space-y-4">
              <div className=" relative w-17 h-13">
                <Image
                  src={"/images/TT LogoTT Logo 1 (1).svg"}
                  alt="Logo"
                  fill
                />
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                Ipsam in eos qui consequatur ab cum maxime. Soluta dolor quae
                Ipsam in eos qui consequatur ab.
              </p>
            </div>
            <div className="flex justify-between lg:justify-center lg:gap-5 xl:gap-30 span-cols-2 lg:col-span-2">
              {/* Let Us Help */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold">Let Us Help</h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      My Account
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      FAQs
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      Categories
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      All Products
                    </a>
                  </li>
                </ul>
              </div>

              {/* Policies */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold">Policies</h3>
                <ul className="space-y-3">
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      Refund Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      About Us
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      Cancellation Policy
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      Terms and Conditions
                    </a>
                  </li>
                  <li>
                    <a
                      href="#"
                      className="text-sm text-gray-300 hover:text-white transition-colors"
                    >
                      Privacy Policy
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            {/* Send Email */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold">Send Email</h3>

              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Email address"
                  className="flex-1 px-4 py-3 bg-white text-gray-900 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#BE968E] text-sm"
                />
                <button className="px-6 py-3 bg-[#BE968E] hover:bg-[#BE968E]/90 text-white rounded-lg transition-colors font-medium text-sm">
                  Send
                </button>
              </div>

              {/* Social Media */}
              <div className="space-y-3">
                <h4 className="text-sm font-semibold">Follow Us</h4>

                <div className="flex gap-3">
                  <a
                    href="#"
                    className="w-10 h-10  text-white rounded-lg flex items-center justify-center"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>

                  <a
                    href="#"
                    className="w-10 h-10  text-white rounded-lg flex items-center justify-center"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>

                  <a
                    href="#"
                    className="w-10 h-10  text-white rounded-lg flex items-center justify-center"
                  >
                    <Instagram className="w-5 h-5" />
                  </a>

                  <a
                    href="#"
                    className="w-10 h-10  text-white rounded-lg flex items-center justify-center"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>

                  <a
                    href="#"
                    className="w-10 h-10  text-white rounded-lg flex items-center justify-center"
                  >
                    <FaWhatsapp className="w-5 h-5" />
                  </a>

                  <a
                    href="#"
                    className="w-10 h-10  text-white rounded-lg flex items-center justify-center"
                  >
                    <FaTelegramPlane className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
