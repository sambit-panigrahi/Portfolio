import { motion } from "framer-motion";
import projects from "../data/projects";
import { useRef } from "react";

const Projects = () => {
  const sliderRef = useRef(null);

  const scroll = (direction) => {
    const scrollAmount = direction === "left" ? -350 : 350;
    sliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-24 px-6 bg-slate-950">
      <div className="max-w-7xl mx-auto">

        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold text-white">
            My <span className="text-blue-400">Projects</span>
          </h2>

          <div className="flex gap-4 text-2xl text-blue-400">
            <button onClick={() => scroll("left")}>←</button>
            <button onClick={() => scroll("right")}>→</button>
          </div>
        </div>

        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="min-w-[280px] md:min-w-[320px] bg-slate-800 rounded-xl border border-slate-700 hover:border-blue-500 transition"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-48 object-cover rounded-t-xl"
              />

              <div className="p-6">
                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4">
                  {project.description}
                </p>

                <div className="flex gap-4">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                  >
                    Demo
                  </a>
                  <a
                    href={project.code}
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 border border-blue-500 text-blue-400 rounded hover:bg-blue-500 hover:text-white transition"
                  >
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;
