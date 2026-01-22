import resumePDF from "../assets/Ebin_Benny_Resume.pdf";

export default function Resume() {
  return (
    <section className="min-h-screen py-20 px-4 flex flex-col items-center justify-center bg-black text-white">
      <h2 className="text-4xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-blue-500">
        My Resume
      </h2>
      <p className="mb-6 text-gray-300 text-center max-w-xl">
        Download my professional resume to know more about my skills and experience.
      </p>
      <a
        href={resumePDF}
        download
        className="px-6 py-3 bg-green-400 hover:bg-green-500 text-black font-semibold rounded-lg transition"
      >
        Download PDF
      </a>
    </section>
  );
}
