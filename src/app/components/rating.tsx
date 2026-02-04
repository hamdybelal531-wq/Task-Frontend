import React from "react";
import { MessageCircle } from "lucide-react";

interface Rating {
  stars: number;
  percentage: number;
}

const RatingReviews: React.FC = () => {
  const ratings: Rating[] = [
    { stars: 5, percentage: 67 },
    { stars: 4, percentage: 15 },
    { stars: 3, percentage: 6 },
    { stars: 2, percentage: 3 },
    { stars: 1, percentage: 9 },
  ];

  const averageRating: number = 4.5;
  const totalReviews: string = "3.0K";

  return (
    <div className="w-full my-20">
      <div className="bg-white rounded-lg">
        {/* Header */}
        <div className="mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
            Rating & Reviews
          </h2>
          <div className="h-1 w-16 bg-[#BE968E] mt-2"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Average Rating - Left Side */}
          <div className="xl:col-span-2 flex flex-col items-center xl:items-start">
            <div className="flex items-baseline">
              <span className="text-6xl sm:text-7xl xl:text-[120px] font-bold text-gray-900">
                {averageRating.toString().replace(".", ",")}
              </span>
              <span className="text-2xl sm:text-3xl text-gray-400 ml-2">
                /5
              </span>
            </div>
          </div>

          {/* Rating Bars - Middle */}
          <div className="xl:col-span-7 space-y-2 sm:space-y-3">
            {ratings.map((rating: Rating) => (
              <div
                key={rating.stars}
                className="flex items-center gap-3 sm:gap-2"
              >
                {/* Star Icon */}
                <div className="flex items-center gap-1 min-w-10 sm:min-w-12.5">
                  <svg
                    className="w-5 h-5 sm:w-6 sm:h-6 fill-[#BE968E]"
                    viewBox="0 0 24 24"
                    aria-label={`${rating.stars} stars`}
                  >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  <span className="text-sm sm:text-base font-medium text-gray-700">
                    {rating.stars}
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="flex-1 h-2 sm:h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#BE968E] transition-all duration-300"
                    style={{ width: `${rating.percentage}%` }}
                    role="progressbar"
                    aria-valuenow={rating.percentage}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  ></div>
                </div>

                {/* Percentage */}
                <span className="text-sm sm:text-[20px] font-medium text-gray-700 min-w-12.5 sm:min-w-15 text-right">
                  %{rating.percentage}
                </span>
              </div>
            ))}
          </div>

          {/* Total Reviews & Button - Right Side */}
          <div className="xl:col-span-3 flex flex-col items-center lg:items-center gap-4 text-center">
            <div className="text-center lg:text-right">
              <p className="text-sm sm:text-base text-gray-600 mb-1">
                Total Reviews
              </p>
              <p className="text-4xl sm:text-[60px] font-semibold text-gray-900">
                {totalReviews}
              </p>
            </div>

            <button
              className="flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-3.5 bg-[#BE968E] text-white rounded-lg transition-colors duration-200 font-medium text-sm sm:text-base w-full sm:w-auto justify-center"
              aria-label="Add a comment"
            >
              <span className="text-nowrap cursor-pointer">Add Comment</span>
              <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RatingReviews;
