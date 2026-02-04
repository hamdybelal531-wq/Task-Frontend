"use client";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Image from "next/image";

export default function ProductCard() {
  const Products = [
    {
      id: 1,
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: 900,
      rating: 4.5,
      reviewCount: 2910,
      image: "/images/61GoUmCw1PL._AC_SX679_-removebg-preview.svg",
      colors: ["#C4A589", "#2C2C2C", "#E8E8E8"],
      moreColors: 2,
      inStock: true,
      offer: 25,
      discound: 1200,
    },
    {
      id: 2,
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: 900,
      rating: 4.5,
      reviewCount: 2910,
      image: "/images/61rjMSPiDvL._AC_SY879_-removebg-preview 1.svg",
      colors: ["#C4A589", "#2C2C2C", "#E8E8E8"],
      moreColors: 2,
      inStock: true,
    },
    {
      id: 3,
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: 900,
      rating: 4.5,
      reviewCount: 2910,
      image: "/images/81jorIOyDhL._AC_SX679_-removebg-preview.svg",
      colors: ["#C4A589", "#2C2C2C", "#E8E8E8"],
      moreColors: 2,
      inStock: true,
    },
    {
      id: 4,
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: 900,
      rating: 4.5,
      reviewCount: 2910,
      image: "/images/61K-51V+wsL._AC_SX679_-removebg-preview.svg",
      colors: ["#C4A589", "#2C2C2C", "#E8E8E8"],
      moreColors: 2,
      inStock: true,
      offer: 25,
      discound: 1200,
    },
    {
      id: 5,
      category: "Dresses",
      title:
        "J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..",
      price: 900,
      rating: 4.5,
      reviewCount: 2910,
      image: "/images/61GoUmCw1PL._AC_SX679_-removebg-preview.svg",
      colors: ["#C4A589", "#2C2C2C", "#E8E8E8"],
      moreColors: 2,
      inStock: true,
    },
  ];
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 5,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 2,
    },
  };
  return (
    <div className="my-15">
      <div className="mb-6 sm:mb-2">
        <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
          Similar Items
        </h2>
        <div className="h-1 w-16 bg-[#BE968E] mt-2"></div>
      </div>
      <Carousel
        responsive={responsive}
        infinite={true}
        arrows={true}
        itemClass="carousel-item-padding-40-px"
        containerClass="carousel-container"
      >
        {Products.map((product) => (
          <div key={product.id} className="lg:w-[95%] mx-auto w-[95%] my-10">
            <div className="bg-white rounded-lg overflow-hidden  duration-300">
              {/* Image Container */}
              <div className="relative aspect-square ">
                <div className="relative w-full h-full min-h-45 lg:min-h-full border border-[#4040401A] rounded-lg">
                  <Image
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover p-8 lg:p-12"
                    fill
                  />
                </div>

                {/* Action Buttons */}
                {product.offer && (
                  <div className=" absolute lg:top-5 lg:left-5 top-2 left-2 bg-white text-[#BE968E] text-[10px] lg:text-xs font-semibold px-1 py-1 rounded-br-lg border border-[#4040401A]">
                    {" "}
                    {product.offer}% OFF
                  </div>
                )}
                <div className="absolute top-2 lg:top-4 right-4 flex flex-row gap-2">
                  <div className=" relative lg:w-8 lg:h-8  w-6 h-6 border-2 border-[#4040401A]">
                    {" "}
                    <Image
                      src={"/images/bag-add.svg"}
                      alt="icon"
                      fill
                      className="p-1"
                    ></Image>
                  </div>
                  <div className=" relative lg:w-8 lg:h-8  w-6 h-6 border-2 border-[#4040401A] ">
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

              {/* Product Info */}
              <div className="p-4">
                {/* Category & Rating */}
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    {product.category}
                  </span>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="#BE968E">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                    <span className="text-sm font-semibold text-gray-900">
                      {product.rating}
                    </span>
                    <span className="text-sm text-gray-500">
                      ({product.reviewCount})
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="lg:text-base text-[10px] text-gray-900 mb-3 line-clamp-2 min-h-12">
                  {product.title}
                </h3>

                {/* Price & Colors */}
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                  <div className="flex items-center gap-2">
                    <span className="lg:text-xl text-[14px] font-medium text-gray-900">
                      AED {product.price}
                    </span>
                    {product.discound && (
                      <span className="lg:text-[16px] text-[12px] font-light text-[#777] line-through">
                        AED {product.discound}
                      </span>
                    )}
                  </div>

                  {/* Color Options */}
                  <div className="flex items-center gap-1.5">
                    {product.colors.map((color, index) => (
                      <div
                        key={index}
                        className="w-6 h-6 rounded-full border-2 border-gray-300 cursor-pointer hover:border-gray-400 transition-colors"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                    {product.moreColors > 0 && (
                      <span className="text-sm text-gray-600 ml-1">
                        +{product.moreColors}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}
