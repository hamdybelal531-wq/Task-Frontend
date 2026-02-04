"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <>
      <div className="h-22.75 bg-[#FFFFFF] flex justify-between items-center w-full shadow-sm px-7.5 xl:px-30 relative z-50">
        <div className="flex items-center">
          {/* logo */}
          <div className="relative h-12.75 w-16.5 mr-15">
            <Image
              src="/images/TT LogoTT Logo 1.svg"
              alt="Logo"
              fill
              className="absolute"
            />
          </div>
          {/* links - desktop */}
          <ul className="xl:flex space-x-6 justify-center items-center hidden">
            <li>
              <Link href="/" className="flex items-center gap-2">
                <span className="relative h-4 w-3.5 block">
                  <Image src="/images/home 04.svg" alt="icon" fill />
                </span>
                <span className="text font-extralight text-[14px]">Home</span>
              </Link>
            </li>
            <li>
              <Link href="/" className="flex items-center gap-2">
                <span className="relative h-4 w-3.5 block">
                  <Image src="/images/apps.svg" alt="icon" fill />
                </span>
                <span className="text font-extralight text-[14px]">
                  Our Category
                </span>
              </Link>
            </li>
            <li>
              <Link href="/" className="flex items-center gap-2">
                <span className="relative h-4 w-3.5 block">
                  <Image src="/images/interactive.svg" alt="icon" fill />
                </span>
                <span className="text font-extralight text-[14px]">
                  About Us
                </span>
              </Link>
            </li>
            <li>
              <Link href="/" className="flex items-center gap-2">
                <span className="relative h-4 w-3.5 block">
                  <Image src="/images/id card.svg" alt="icon" fill />
                </span>
                <span className="text font-extralight text-[14px]">
                  Contact Us
                </span>
              </Link>
            </li>
            <li>
              <Link href="/" className="flex items-center gap-2">
                <span className="relative h-4 w-3.5 block">
                  <Image src="/images/chat-information.svg" alt="icon" fill />
                </span>
                <span className="text font-extralight text-[14px]">FAQs</span>
              </Link>
            </li>
          </ul>
        </div>

        {/* icons - desktop */}
        <div className="icons xl:flex hidden">
          <ul className="flex space-x-4">
            <li className="relative h-6 w-6 text-black/50 cursor-pointer">
              <Image
                src="/images/shopping bag.svg"
                alt="search"
                fill
                className="absolute"
              />
            </li>
            <li className="relative h-6 w-6 text-black/50 cursor-pointer">
              <Image
                src="/images/notification 03.svg"
                alt="search"
                fill
                className="absolute"
              />
            </li>
            <li className="relative h-6 w-6 text-black/50 cursor-pointer">
              <Image
                src="/images/Vector.svg"
                alt="search"
                fill
                className="absolute"
              />
            </li>
            <li className="text-black cursor-pointer flex items-center justify-center">
              <span className="-mt-px">EN</span>
              <div className="relative h-6 w-6">
                <Image
                  src="/images/Group.svg"
                  alt="search"
                  fill
                  className="absolute"
                />
              </div>
            </li>
            <li className="relative text-black cursor-pointer flex items-center justify-center">
              <div
                className="flex items-center"
                onClick={() => setIsOpen(!isOpen)}
              >
                <div className="relative h-6 w-6">
                  <Image
                    src="/images/user.svg"
                    alt="user"
                    fill
                    className="absolute"
                  />
                </div>
                <div className="relative h-6 w-6">
                  <Image
                    src="/images/Group.svg"
                    alt="dropdown"
                    fill
                    className="absolute"
                  />
                </div>
              </div>

              {/* Dropdown Menu */}
              {isOpen && (
                <div className="absolute top-full right-0 mt-2 bg-white shadow-lg rounded-lg overflow-hidden min-w-35 z-50">
                  <Link href={"/login"}>
                    <button
                      className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors text-[14px] cursor-pointer"
                      onClick={() => {
                        console.log("Login clicked");
                        setIsOpen(false);
                      }}
                    >
                      Login
                    </button>
                  </Link>
                  <Link href={"/register"}>
                    <button
                      className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors text-[14px] cursor-pointer"
                      onClick={() => {
                        console.log("Sign Up clicked");
                        setIsOpen(false);
                      }}
                    >
                      Sign Up
                    </button>
                  </Link>
                </div>
              )}
            </li>
          </ul>
        </div>

        {/* mobile menu button */}
        <div className="xl:hidden">
          <button
            onClick={toggleMenu}
            className="relative h-6 w-6 focus:outline-none cursor-pointer"
          >
            <Image
              src="/images/mingcute_menu-fill.svg"
              alt="menu"
              fill
              className="absolute"
            />
          </button>
        </div>
      </div>

      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 z-40 xl:hidden transition-opacity duration-300 ${
          isMenuOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
        onClick={toggleMenu}
      />

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-70 bg-white shadow-2xl z-50 xl:hidden transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close button */}
        <div className="flex justify-end p-6">
          <button
            onClick={toggleMenu}
            className="text-2xl font-light text-gray-600 hover:text-gray-900 cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Mobile Navigation Links */}
        <ul className="flex flex-col space-y-6 px-8">
          <li>
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={toggleMenu}
            >
              <span className="relative h-5 w-5 block">
                <Image src="/images/home 04.svg" alt="icon" fill />
              </span>
              <span className="text font-light text-[16px]">Home</span>
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={toggleMenu}
            >
              <span className="relative h-5 w-5 block">
                <Image src="/images/apps.svg" alt="icon" fill />
              </span>
              <span className="text font-light text-[16px]">Our Category</span>
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={toggleMenu}
            >
              <span className="relative h-5 w-5 block">
                <Image src="/images/interactive.svg" alt="icon" fill />
              </span>
              <span className="text font-light text-[16px]">About Us</span>
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={toggleMenu}
            >
              <span className="relative h-5 w-5 block">
                <Image src="/images/id card.svg" alt="icon" fill />
              </span>
              <span className="text font-light text-[16px]">Contact Us</span>
            </Link>
          </li>
          <li>
            <Link
              href="/"
              className="flex items-center gap-3"
              onClick={toggleMenu}
            >
              <span className="relative h-5 w-5 block">
                <Image src="/images/chat-information.svg" alt="icon" fill />
              </span>
              <span className="text font-light text-[16px]">FAQs</span>
            </Link>
          </li>
        </ul>

        {/* Divider */}
        <div className="border-t border-gray-200 my-6 mx-8" />

        {/* Mobile Icons Section */}
        <div className="px-8">
          <ul className="flex flex-col space-y-5">
            <li className="flex items-center gap-3 cursor-pointer">
              <div className="relative h-6 w-6">
                <Image src="/images/shopping bag.svg" alt="cart" fill />
              </div>
              <span className="text font-light text-[16px]">Shopping Bag</span>
            </li>
            <li className="flex items-center gap-3 cursor-pointer">
              <div className="relative h-6 w-6">
                <Image
                  src="/images/notification 03.svg"
                  alt="notifications"
                  fill
                />
              </div>
              <span className="text font-light text-[16px]">Notifications</span>
            </li>
            <li className="flex items-center gap-3 cursor-pointer">
              <div className="relative h-6 w-6">
                <Image src="/images/Vector.svg" alt="search" fill />
              </div>
              <span className="text font-light text-[16px]">Search</span>
            </li>
            <li className="flex items-center gap-3 cursor-pointer">
              <span className="text font-light text-[16px]">EN</span>
              <div className="relative h-5 w-5">
                <Image src="/images/Group.svg" alt="language" fill />
              </div>
            </li>
            <Link href={"/login"}>
              <li className="flex items-center gap-3 cursor-pointer">
                <div className="relative h-6 w-6">
                  <Image src="/images/user.svg" alt="user" fill />
                </div>
                <span className="text font-light text-[16px]">Account</span>
              </li>
            </Link>
          </ul>
        </div>
      </div>

      {/* background Product Details */}
      <div className="bg-[url('/images/productdetails.jpg')] bg-cover bg-center h-49.5 relative">
        <div className="absolute top-0 left-0 w-full h-full bg-[#E9E9E9]/95"></div>
        <div className="w-61.75 h-12">
          <h2 className=" hidden xl:block absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl  font-semibold text-black/500 text-nowrap">
            Product Details
          </h2>
          <h2 className="xl:hidden  absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-4xl  font-semibold text-black/500 text-nowrap">
            T-Shirt
          </h2>
        </div>
      </div>
    </>
  );
}
