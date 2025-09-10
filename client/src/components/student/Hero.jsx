import React from "react";
import { assets } from "../../assets/assets";
import SearchBar from "./SearchBar";
const Hero = () => {
  return (
    <div className="flex flex-col items-center justify-center w-full md:pt-36 pt-20 px-7 md:px-0 space-y-7 text-center bg-gradient-to-b from-green-200">
      <h1 className="md:text-home-heading-large text-home-heading-small relative font-bold text-gray-800 max-w-3xl mx-auto">
        Empower your future with the courses designed to{" "}
        <span className="text-green-600 ">fit your choice.</span>
        <img
          src={assets.sketch}
          alt="sketch"
          className="md:block hidden absolute bottom-7 right-0"
        />
      </h1>
      <p className="md:block hidden text-gray-500 max-w-2xl mx-auto">
        Learn anything, anytime, anywhere
        Discover high-quality courses designed to boost your skills, fuel your passion, and help you succeed — all at your own pace. 
      </p>
      <p className="md:hidden text-gray-500 max-w-sm mx-auto">
        Empowering learners through accessible, interactive, and high-quality online education. Learn anytime, anywhere.
      </p>
      <SearchBar/>
    </div>
  );
};

export default Hero;
