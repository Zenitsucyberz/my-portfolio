const projects = [
  { title: "E-Commerce App", description: "Laravel + MySQL" },
  { title: "Portfolio Website", description: "React + Tailwind" },
  { title: "Travel Management System", description: "Java + Spring Boot" },
  { title: "PhotoBook App", description: "React + Express" },
];

export default function Portfolio() {
  return (
    <section className="min-h-screen py-24 px-4">
      <h2 className="text-4xl font-bold text-center mb-12">My Work</h2>

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
        {projects.map((p, i) => (
          <div
            key={i}
            className="relative bg-white/5 border border-white/10 rounded-2xl p-6 hover:scale-105 transition"
          >
            <h3 className="text-xl font-semibold mb-2">{p.title}</h3>
            <p className="text-gray-400">{p.description}</p>
            <span className="text-green-400 mt-4 inline-block">
              View Project →
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
