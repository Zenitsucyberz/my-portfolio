import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-black/90 backdrop-blur-md fixed w-full z-50 top-0 shadow-md">
      <div className="container mx-auto flex justify-between items-center p-4">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
          Ebin Benny
        </div>
        <div className="space-x-6 text-white">
          <Link to="/" className="hover:text-green-400 transition">Home</Link>
          <Link to="/about" className="hover:text-green-400 transition">About</Link>
          <Link to="/resume" className="hover:text-green-400 transition">Resume</Link>
          <Link to="/portfolio" className="hover:text-green-400 transition">Portfolio</Link>
          <Link to="/contact" className="hover:text-green-400 transition">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
