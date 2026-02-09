import { GoArrowRight } from "react-icons/go";

const Hero = () => {
  return (
    <>
      <div className="bg-gray-100 rounded-3xl sm:p-8 mt-6 flex flex-col-reverse md:flex-row items-center justify-between gap-8">
        {/* Left Content */}

        <div className="max-w-md text-center md:text-left">
          <p className="text-red-500 font-semibold mb-2">25% OFF</p>
          <h1 className="text-4xl font-semibold mb-2">Summer Sale</h1>
          <p className="text-gray-500 mb-6">
          
            Discover our summer styles with discount
          </p>

          {/* <button className="bg-black text-white px-9 py-4 hover:bg-gray-800 transition"> */}

          <button className="inline-flex items-center gap-2 bg-black text-white px-9 py-4 rounded-lg hover:bg-gray-800 transition duration-300">

            Shop Now 
   <GoArrowRight className="text-lg" />

          </button>
        </div>

        {/* Right Images */}

        <img
          src="/Hero-shose.svg"
          alt="Main shose"
          className="w-[220] sm:w-[260] md:w-[320px] object-contain transform transition-transform duration-300 ease-in-out hover:scale-110"
        />
      </div>
    </>
  );
};
export default Hero;
