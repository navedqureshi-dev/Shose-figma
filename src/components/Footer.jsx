import { FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-[#201B21] w-full">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Left */}
        <div className="flex items-center gap-3">
          <img src="/icon.png" alt="Logo" className="h-8 w-8" />
          <h2 className="font-semibold text-lg text-white">SUN CO.</h2>
        </div>

        {/* Center */}
        <h3 className="text-gray-400 text-sm hidden md:block">
          © 2023 dot.cards text task. All rights reserved
        </h3>

        {/* Right */}
        <div className="flex gap-4 text-xl">
          <FaTwitter className="text-blue-400 hover:text-blue-500 cursor-pointer transition" />
          <FaInstagram className="text-pink-500 hover:text-pink-600 cursor-pointer transition" />
          <FaYoutube className="text-red-500 hover:text-red-600 cursor-pointer transition" />
        </div>

      </div>
    </footer>
  );
};

export default Footer;
