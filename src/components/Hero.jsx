import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 bg-slate-950"
    >
      <div className="grid md:grid-cols-2 gap-10 items-center max-w-6xl">
        
        {/* LEFT TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hi, I’m <span className="text-blue-500">SAMBIT</span>
          </h1>
          <h2 className="text-2xl mb-4">
            Full Stack Developer
          </h2>
          <p className="text-gray-400 mb-6">
            Creating stunning web experiences using modern technologies,
            research, and clean design principles.
          </p>

          <a
            href="#contact"
            className="inline-block bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg transition"
          >
            Contact Me
          </a>
        </motion.div>

        {/* RIGHT IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: [0, -15, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="flex justify-center"
        >
          <img
            src="photo1.jpeg"
            alt="profile"
            className="w-72 h-72 rounded-full object-cover border-4 border-blue-500 shadow-xl"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
