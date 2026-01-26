import { useEffect, useState } from "react";
import {
  FaTwitter,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Home() {
  const [activeSection, setActiveSection] = useState("home");

  // 🔹 Detect active section on scroll
  useEffect(() => {
    const sections = ["home", "about", "portfolio", "contact"];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;

      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (
          section &&
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActiveSection(id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navClass = (id) =>
    `hover:border-b-2 border-green-500 ${
      activeSection === id ? "border-b-2" : ""
    }`;

  return (
    <div
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 scroll-smooth"
    >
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

        {/* Navigation */}
        <nav className="flex space-x-6 mt-8 text-lg font-medium justify-center">
          <a href="#home" className={navClass("home")}>Home</a>
          <a href="#about" className={navClass("about")}>About</a>
          <a
            href="/Resume.pdf"
            download
            className="hover:border-b-2 border-green-500"
          >
            Resume
          </a>
          <a href="#portfolio" className={navClass("portfolio")}>Portfolio</a>
          <a href="#contact" className={navClass("contact")}>Contact</a>
        </nav>

        {/* Social Links (replace with your real profiles) */}
        <div className="flex space-x-4 mt-8 justify-center">
          <a
            href="https://twitter.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Twitter"
            className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"
          >
            <FaTwitter />
          </a>

          <a
            href="https://facebook.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://instagram.com/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://linkedin.com/in/YOUR_USERNAME"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-3 bg-gray-800 rounded-full hover:bg-green-500 transition"
          >
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </div>
  );
}
