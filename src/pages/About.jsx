import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FaCar,
  FaGamepad,
  FaCode,
  FaBook,
} from "react-icons/fa";
import Card from "../components/Card";
import ProfilePic from "./ebin.png"; // make sure path is correct

export default function About() {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const section = document.getElementById("skills-section");
      if (section) {
        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight - 100) {
          setInView(true);
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const skills = [
    { name: "HTML", level: 100 },
    { name: "CSS", level: 90 },
    { name: "JavaScript", level: 75 },
    { name: "PHP", level: 90 },
    { name: "Laravel", level: 90 },
    { name: "MySQL", level: 50 },
  ];

  const interests = [
    { name: "Driving", icon: <FaCar className="text-yellow-400 text-3xl" /> },
    { name: "Gaming", icon: <FaGamepad className="text-pink-500 text-3xl" /> },
    { name: "Coding", icon: <FaCode className="text-red-500 text-3xl" /> },
    { name: "Reading", icon: <FaBook className="text-blue-500 text-3xl" /> },
  ];

  return (
    <section className="min-h-screen py-20 px-4 bg-black text-white">
      <div className="container mx-auto max-w-5xl">
        {/* About Header */}
        <h2 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
          Learn More About Me
        </h2>

        {/* Profile Section */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-12 mb-12">
          {/* Profile Image */}
          <div className="flex-shrink-0 w-full md:w-1/3">
            <img
              src={ProfilePic}
              alt="Ebin Benny"
              className="w-full rounded-md object-cover"
            />
          </div>

          {/* Text Content */}
          <div className="flex-1 text-left space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-green-500 mb-4">
                Software Developer
              </h3>
              <p className="text-white italic mb-6">
                Welcome to my portfolio! I'm Ebin Benny, a passionate software
                developer based in Thrissur, Kerala, India. With a Bachelor's
                degree in Computer Science, I have a strong foundation in
                programming and problem-solving. I specialize in web
                development, leveraging technologies like HTML, CSS, JavaScript,
                PHP, and Laravel to build robust and scalable applications.
              </p>

              {/* Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-y-2 gap-x-6 text-white">
                <p>
                  <span className="text-green-500">{">"} Birthday:</span> 4 July
                  2002
                </p>
                <p>
                  <span className="text-green-500">{">"} Age:</span> 21
                </p>
                <p>
                  <span className="text-green-500">{">"} Website:</span>{" "}
                  www.example.com
                </p>
                <p>
                  <span className="text-green-500">{">"} Degree:</span>{" "}
                  Bachelors
                </p>
                <p>
                  <span className="text-green-500">{">"} Phone:</span>{" "}
                  +91-7561839109
                </p>
                <p>
                  <span className="text-green-500">{">"} Email:</span>{" "}
                  ebinbenny055@gmail.com
                </p>
                <p>
                  <span className="text-green-500">{">"} City:</span> Thrissur,
                  Kerala, India
                </p>
                <p>
                  <span className="text-green-500">{">"} Freelance:</span>{" "}
                  Available
                </p>
              </div>
            </div>

            <p className="text-white mt-6 leading-relaxed">
              In my journey as a developer, I've had the opportunity to work on
              various projects, from creating dynamic websites to developing
              custom software solutions. I'm dedicated to staying updated with
              the latest trends and technologies in the field, ensuring that I
              deliver cutting-edge solutions to my clients. If you have a
              project in mind or want to collaborate, feel free to reach out.
              Let's work together to bring your ideas to life!
            </p>
          </div>
        </div>

        {/* Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <Card title="Happy Clients" value="15+" />
          <Card title="Projects" value="20+" />
          <Card title="Hours of Support" value="500+" />
          <Card title="Experience" value="3 Years" />
        </div>

        {/* Skills Section */}
        <div id="skills-section" className="mb-12">
          <h3 className="text-2xl font-semibold mb-6">Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index}>
                <div className="flex justify-between mb-1">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="w-full bg-gray-700 rounded-full h-3">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: inView ? `${skill.level}%` : 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="bg-green-500 h-3 rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interests Section */}
        <h3 className="text-2xl font-semibold mb-6">Interests</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {interests.map((interest, i) => (
            <div
              key={i}
              className="flex flex-col items-center justify-center bg-gray-900 p-6 rounded-md shadow-md hover:scale-105 transition-transform duration-300"
            >
              {interest.icon}
              <p className="mt-3 font-semibold">{interest.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
