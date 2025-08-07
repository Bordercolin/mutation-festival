import React from "react";
import { HeroProps } from "@/types/HeroProps";

const Hero: React.FC<HeroProps> = ({
  backgroundImage,
  title,
  subtitle,
  date,
  location,
  accessInfo,
}) => {

  return (
    <div className="relative w-full h-screen bg-black">
      {/* Background Image */}
      <img
        src={backgroundImage}
        alt="Hero Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      {/* Hero Content */}
      <div className="relative flex flex-col items-start justify-center h-full px-6 md:px-12 lg:px-24 text-white">
        <h1 className="text-4xl md:text-6xl font-bold uppercase">{title}</h1>
        <h2 className="text-2xl md:text-3xl mt-4">{subtitle}</h2>
        <p className="text-lg md:text-xl mt-4">
          {date} <br /> {location}
        </p>
        <p className="text-md md:text-lg mt-2">{accessInfo}</p>
      </div>
    </div>
  );
};

export default Hero;
