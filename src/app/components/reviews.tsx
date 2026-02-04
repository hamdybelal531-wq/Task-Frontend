import { JSX } from "react";
import Image from "next/image";

interface Review {
  id: number;
  name: string;
  rating: number;
  date: string;
  comment: string;
}

const ReviewsList: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      id: 2,
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      id: 3,
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
    {
      id: 4,
      name: "Alex Daewn",
      rating: 4,
      date: "4 months ago",
      comment:
        "Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed diam nonummy dolor sit Lorem ipsum dolor sit amet, consectetuer adipiscing elit, sed",
    },
  ];

  const renderStars = (rating: number): JSX.Element[] => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 sm:w-6 sm:h-6 ${
          index < rating ? "fill-[#BE968E]" : "fill-[#BE968E]/30"
        }`}
        viewBox="0 0 24 24"
      >
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ));
  };

  return (
    <div className="w-full relative">
      <div className="absolute  bottom-0  left-0">
        {" "}
        <Image
          src={"/images/Layer_1.svg"}
          alt="logo"
          width={100}
          height={150}
        ></Image>
      </div>
      <div className="space-y-6 sm:space-y-8">
        {/* Reviews List */}
        {reviews.map((review) => (
          <div
            key={review.id}
            className="pb-6 sm:pb-8 border-b border-gray-200 last:border-b-0"
          >
            {/* Header - Name, Stars, and Date */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 mb-3 sm:mb-4">
              <div className="flex items-center gap-3">
                <h3 className="text-lg sm:text-[20px] font-semibold text-gray-900">
                  {review.name}
                </h3>
                <div className="flex gap-1">{renderStars(review.rating)}</div>
              </div>
              <span className="text-sm sm:text-[16px]  text-[#020202]">
                {review.date}
              </span>
            </div>

            {/* Comment */}
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {review.comment}
            </p>
          </div>
        ))}

        {/* View More Button */}
        <div className="flex justify-center pt-4">
          <button className="px-8 cursor-pointer sm:px-12 py-3 sm:py-3.5 text-[#BE968E] bg-[#F5F5F5] rounded-lg transition-colors duration-200 font-medium text-sm sm:text-base">
            View More Comments
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReviewsList;
