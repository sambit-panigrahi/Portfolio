import { motion } from "framer-motion";

const skills = [
  "Frontend Development",
  "Backend Development",
  "Database Management",
  "API Integration",
  "Cloud Services",
  "Dev Tools & Git",
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-slate-950">
      <motion.h2
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-4xl font-bold text-center mb-12"
      >
        <span className="text-white">My </span>
        <span className="text-blue-500">Skills</span>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {skills.map((skill, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10, scale: 1.05 }}
            className="bg-slate-800 p-6 rounded-xl border border-slate-700 hover:border-blue-500 transition"
          >
            <h3 className="text-xl font-semibold text-center">
              {skill}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
