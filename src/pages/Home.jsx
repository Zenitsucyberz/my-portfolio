import React from "react";
import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-black text-white px-4">
      {/* Name & Description */}
      <div className="text-center">
        <h1 className="text-6xl md:text-7xl font-bold mb-4 ">Ebin Benny</h1>
        <p className="text-xl md:text-2xl">
          I'm a passionate <span className="underline decoration-green-500">Software Developer</span> from Kerala, India
        </p>
      </div>

      {/* Navbar */}
      <nav className="flex space-x-6 mt-8 text-lg font-medium">
        <a href="/home" className="text-white border-b-2 border-green-500">Home</a>
        <a href="/about" className="hover:border-b-2 border-green-500">About</a>
        <a href="/Resume.pdf" download className="hover:border-b-2 border-green-500">Resume</a>
        <a href="/portfolio" className="hover:border-b-2 border-green-500">Portfolio</a>
        <a href="/contact" className="hover:border-b-2 border-green-500">Contact</a>
      </nav>

      {/* Social Icons */}
      <div className="flex space-x-4 mt-8">
        <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition">
          <FaTwitter />
        </a>
        <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition">
          <FaFacebookF />
        </a>
        <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition">
          <FaInstagram />
        </a>
        <a href="#" className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition">
          <FaLinkedinIn />
        </a>
      </div>
    </div>
  );
}
