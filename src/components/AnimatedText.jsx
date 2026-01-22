import { motion } from "framer-motion";

export default function AnimatedText({ text }) {
  return (
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      className="text-5xl md:text-6xl font-bold text-center bg-clip-text text-transparent bg-gradient-to-r from-green-400 via-blue-400 to-purple-500"
    >
      {text}
    </motion.h1>
  );
}
