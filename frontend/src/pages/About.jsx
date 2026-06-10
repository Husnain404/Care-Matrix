/* eslint-disable no-unused-vars */
import React from "react";
import about_image from "../assets/about_image.png";

const About = () => {
  return (
    <div className="w-full">
      {/* Section Title */}
      <div className="text-center text-3xl pt-10 text-gray-600 font-semibold">
        <p>
          ABOUT <span className="text-gray-800 font-bold">US</span>
        </p>
      </div>

      {/* About Section (Image Left + Text Right, Fully Utilized) */}
      <div className="my-10 flex flex-col md:flex-row items-center md:items-stretch w-full">
        {/* Left: Image Section */}
        <div className="w-full md:w-2/5 flex justify-start items-center mr-8">
          {" "}
          {/* Removed padding and added margin-right */}
          <img
            className="w-full max-w-[450px] md:max-w-none h-auto md:h-full object-cover rounded-lg shadow-lg"
            src={about_image}
            alt="About Us"
          />
        </div>

        {/* Right: Text Section (Now Fully Expanding to Right Side) */}
        <div className="w-full md:w-3/5 flex flex-col justify-center gap-4 text-base text-gray-700 px-6 md:px-16 lg:px-24">
          <p className="text-base">
            {" "}
            {/* Slightly larger text */}
            Welcome to <b>Care Matrix</b>, where we believe in seamless,
            efficient, and patient-focused hospital management. Our system
            enhances hospital operations, improves patient care, and streamlines
            workflows through biometric verification, centralized data
            management, and automation.
          </p>
          <p className="text-base">
            {" "}
            {/* Slightly larger text */}
            With cutting-edge technology and a user-friendly interface, we aim
            to bridge the gap between healthcare professionals and patients,
            ensuring a smoother, smarter, and more secure healthcare experience.
          </p>
          <b className="text-gray-900 text-xl">Our Vision</b>
          <p className="text-base">
            {" "}
            {/* Slightly larger text */}
            "Revolutionizing healthcare through innovation and seamless hospital
            management." Care Matrix is committed to transforming hospital
            management by integrating technology, ensuring secure patient
            history management, and enhancing operational efficiency.
          </p>
        </div>
      </div>
      <div className="text-xl my-4">
        <p>
          WHY <span className="text-gray-700 font-semibold">CHOOSE US?</span>
        </p>
      </div>
      <div className="flex flex-col md:flex-row mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer ">
          <b>Efficiency:</b>
          <p>Streamlining hospital operations for better patient outcomes. Care Matrix uses biometric verification and centralized data management to integrate departments for faster access to patient data.</p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer ">
          <b>Convenience:</b>
          <p>Making healthcare accessible and hassle-free, Care Matrix delivers a user-friendly experience with automated scheduling, real-time blood bank management, and dialysis tracking for efficient care.</p>
        </div>

        <div className="border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-primary hover:text-white transition-all duration-300 text-gray-600 cursor-pointer ">
          <b>Personalization:</b>
          <p>Tailoring healthcare to individual needs, Care Matrix delivers personalized care through secure patient records and tailored treatments.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
