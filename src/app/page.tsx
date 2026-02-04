"use client";
import Link from "next/link";
import Navbar from "./components/navbar";
import Productdetails from "./components/product.details";
import RatingReviews from "./components/rating";
import ReviewsList from "./components/reviews";
import SimilarItems from "./components/similer";
import Footer from "./components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="container m-auto lg:px-30 px-5 ">
        <Productdetails />
        <RatingReviews />
        <ReviewsList />
        <SimilarItems />
      </div>
      <Footer />
    </>
  );
}
