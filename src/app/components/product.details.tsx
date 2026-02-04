"use client";
import type CarouselType from "react-multi-carousel";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";
import { useRef, useState } from "react";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export default function Productdetails() {
  const carouselRef = useRef<CarouselType | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 0 },
      items: 1,
      slidesToSlide: 1,
    },
  };

  const Photo = [
    "/images/person.svg",
    "/images/Frame 1000005851.svg",
    "/images/Frame 1000005853.svg",
  ];

  const PhotoDown = [
    "/images/Frame 1000005851.svg",
    "/images/Frame 1000005853.svg",
    "/images/Frame 1000005852.png",
  ];

  const colors = [
    { name: "Sky", value: "#7BA3CC" },
    { name: "Red", value: "#E53E3E" },
    { name: "brawn", value: "#988755" },
    { name: "Blue", value: "#718096" },
    { name: "Gray", value: "#5D5D5B" },
  ];

  const handleCarouselChange = (
    _: number,
    { currentSlide }: { currentSlide: number },
  ) => {
    setActiveIndex(currentSlide);
  };

  return (
    <div className=" relative">
      <div className="absolute -bottom-12 lg:-bottom-20 left-0 w-25 h-37.5">
        <Image
          src="/images/Layer_1.svg"
          alt="logo"
          fill
          className="object-contain"
        />
      </div>

      {/* nav for details */}
      <div className="bg-[#ECECEC66] h-14 w-full my-5 rounded-2xl px-7  space-x-3 flex items-center text-[10px] lg:text-[20px] text-nowrap">
        <span>Home</span>
        <span>{">"}</span>
        <span>Our Category</span>
        <span>{">"}</span>
        <span className="text-[#777]">Product Details</span>
      </div>
      <div className="flex  lg:flex-row flex-col gap-10 py-5">
        <div className="Carousel">
          {/* Carousel Container */}
          <div className="relative h-130 lg:w-80 xl:w-131 w-full p-3  bg-[#F5F5F5] rounded-2xl">
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
              {Photo.map((_, index) => (
                <div
                  key={index}
                  className={`h-1 w-16 rounded-full transition-all duration-300 ${
                    activeIndex === index ? "bg-white" : "bg-white/30"
                  }`}
                />
              ))}
            </div>

            {/* Carousel */}
            <Carousel
              arrows={true}
              responsive={responsive}
              ref={carouselRef}
              afterChange={handleCarouselChange}
            >
              {Photo.map((src, i) => (
                <div key={i} className="relative h-130 w-full">
                  <Image
                    src={src}
                    alt="product"
                    fill
                    sizes="300px"
                    className="object-contain p-5"
                    loading="eager"
                  />
                </div>
              ))}
            </Carousel>
          </div>

          {/* Thumbnails */}
          <div className="Photos  w-full flex  h-25 md:h-45 mt-3">
            {PhotoDown.map((src, i) => (
              <div key={i} className="relative w-full  cursor-pointer">
                <div
                  className={`absolute inset-0 z-10 transition-all w-full ${
                    activeIndex === i ? "" : " border-transparent"
                  }`}
                />
                <Image
                  src={src}
                  alt="thumb"
                  fill
                  sizes="40vw"
                  className="object-contain"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="Details  w-full">
          <div className="icons&Name flex justify-between">
            <div className="text-[#BE968E] p-2 w-20.5 h-9.25 flex items-center justify-center rounded-full border-2 border-[#BE968E]">
              T-Shirt
            </div>
            <div className="icons space-x-2 flex ">
              <div className=" relative w-12 h-10.5  border-2 border-[#4040401A]">
                {" "}
                <Image
                  src={"/images/bag-add.svg"}
                  alt="icon"
                  fill
                  className="p-1"
                ></Image>
              </div>
              <div className=" relative w-12 h-10.5 border-2 border-[#4040401A] ">
                {" "}
                <Image
                  src={"/images/love.svg"}
                  alt="icon"
                  fill
                  className="p-1"
                ></Image>
              </div>
            </div>
          </div>
          {/* About products */}
          <div className="discription">
            <h5 className=" w-full h-72px my-3 text-[24px] text-shadow-black font-medium italic ">
              J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue
            </h5>
            <div className="price">
              <span className="finalyprice w-20.25 h-7.5 text-[20px] font-medium text-shadow-black">
                $300.00
              </span>{" "}
              <span className="disc w-16 h-5.5 font-extralight text-[16px] leading-6 text-[#777] line-through">
                $360.00
              </span>
              <p className="text-[12px] w-48.25 h-4.5 font-light text-black/90">
                This price is exclusive of taxes.
              </p>
              <p className="lg:w-127.5 w-full h-10.5 text-[14px] text-shadow-black my-3">
                Lorem ipsum dolor sit , consectetuer adipiscing elit, sed diam
                nonummy Lorem ipsum dolor sit amet, diam nonummy
              </p>
              {/* start label input */}
              <Separator className="lg:my-4 my-10" />
              <div className="label">
                <div className="w-65 space-y-2 cursor-pointer">
                  <Label htmlFor="type">Type</Label>

                  <Select>
                    <SelectTrigger
                      id="type"
                      className="border-2 border-[#00000026] w-74.75 h-11.25 cursor-pointer"
                    >
                      <SelectValue placeholder="Cotton" />
                    </SelectTrigger>

                    <SelectContent className="cursor-pointer">
                      <SelectItem className="cursor-pointer" value="cotton">
                        Cotton
                      </SelectItem>
                      <SelectItem className="cursor-pointer" value="polyester">
                        Polyester
                      </SelectItem>
                      <SelectItem className="cursor-pointer" value="wool">
                        Wool
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="w-65 space-y-2 mt-2">
                  <Label htmlFor="type">Size</Label>

                  <Select>
                    <SelectTrigger
                      id="type"
                      className="border-2 border-[#00000026] w-74.75 h-11.25"
                    >
                      <SelectValue placeholder="Xl" />
                    </SelectTrigger>

                    <SelectContent>
                      <SelectItem value="cotton">Xl</SelectItem>
                      <SelectItem value="polyester">2xl</SelectItem>
                      <SelectItem value="wool">3xl</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              {/* end label input */}
              {/* start colors */}
              <div className="py-8 bg-white">
                <h2 className="text-lg font-semibold mb-4 text-gray-800">
                  Colors
                </h2>

                <div className="flex gap-3 items-start">
                  {colors.map((color, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center gap-2 cursor-pointer"
                    >
                      <button
                        onClick={() => setActiveIndex(index)}
                        className={`w-10 h-10 rounded-full transition-all cursor-pointer ${
                          activeIndex === index
                            ? "ring-2 ring-offset-2 ring-gray-400"
                            : ""
                        }`}
                        style={{ backgroundColor: color.value }}
                        aria-label={color.name}
                      />
                      {activeIndex === index && (
                        <span className="text-xs text-gray-600">
                          {color.name}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
                {/* end colors */}
                <div className="flex lg:flex-row flex-col lg:items-end  justify-between  gap-4">
                  <div>
                    <div className="flex gap-2 my-5 items-center justify-start  ">
                      <span className="text-md text-gray-700 font-medium">
                        Quantity
                      </span>
                      <span className="text-sm text-gray-500">
                        ($300.00 for Piece)
                      </span>
                    </div>
                    <div className="flex">
                      <div className="flex items-center justify-center gap-2 w-46 bg-[#F5F5F5] border border-gray-200 rounded-lg px-3 py-2">
                        <button
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors cursor-pointer rounded-xl bg-white"
                          aria-label="Decrease quantity"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                          </svg>
                        </button>

                        <span className="w-10 text-center font-medium text-gray-800">
                          01
                        </span>

                        <button
                          className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-800 transition-colors cursor-pointer rounded-xl bg-white"
                          aria-label="Increase quantity"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <line x1="12" y1="5" x2="12" y2="19"></line>
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                          </svg>
                        </button>
                      </div>
                      <div className="ml-2 pl-3 border-l border-gray-200 flex items-center justify-center">
                        <span className="text-[24px] font-semibold text-gray-800">
                          $300.00
                        </span>
                      </div>
                    </div>
                  </div>
                  <button className="flex  cursor-pointer items-center gap-2 px-6 py-3 lg:w-58.5 w-full h-14 text-[16px] bg-[#BE968E] justify-center text-white rounded-lg hover:bg-[#a8857d] transition-colors font-medium">
                    Add To Cart
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="3"
                        y="11"
                        width="18"
                        height="11"
                        rx="2"
                        ry="2"
                      ></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
