import Card from "../components/Card";

const projects = [
  { title: "Project 1", description: "E-commerce Website" },
  { title: "Project 2", description: "Portfolio Website" },
  { title: "Project 3", description: "Blog Platform" },
  { title: "Project 4", description: "Chat App" },
];

export default function Portfolio() {
  return (
    <section className="min-h-screen py-20 px-4 bg-black text-white">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-4xl font-bold mb-8 text-center bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
          My Work
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((proj, idx) => (
            <div
              key={idx}
              className="bg-gray-900 p-6 rounded-xl shadow-lg hover:scale-105 transition-transform"
            >
              <h4 className="text-xl font-semibold mb-2">{proj.title}</h4>
              <p className="text-gray-300">{proj.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
