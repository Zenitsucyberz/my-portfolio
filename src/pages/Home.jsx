import { FaTwitter, FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4">
      
      {/* soft glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 via-blue-500/10 to-purple-500/10 blur-3xl" />

      <div className="relative z-10 text-center">
        <h1 className="text-6xl md:text-7xl font-bold mb-4">
          Ebin Benny
        </h1>

        <p className="text-xl md:text-2xl">
          I'm a passionate{" "}
          <span className="underline decoration-green-500">
            Software Developer
          </span>{" "}
          from Kerala, India
        </p>

        <nav className="flex space-x-6 mt-8 text-lg font-medium justify-center">
          <a href="#home" className="border-b-2 border-green-500">Home</a>
          <a href="#about" className="hover:border-b-2 border-green-500">About</a>
          <a href="/Resume.pdf" download className="hover:border-b-2 border-green-500">Resume</a>
          <a href="#portfolio" className="hover:border-b-2 border-green-500">Portfolio</a>
          <a href="#contact" className="hover:border-b-2 border-green-500 cta">Contact</a>
        </nav>

        <div className="flex space-x-4 mt-8 justify-center">
          <a className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"><FaTwitter /></a>
          <a className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"><FaFacebookF /></a>
          <a className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"><FaInstagram /></a>
          <a className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"><FaLinkedinIn /></a>
        </div>
      </div>
    </div>
  );
}
