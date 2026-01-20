import React from "react";

const About = () => {
  return (
    <section
      id="about"
      className="py-20 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
    >
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8">

        <img
          src="photo2.jpeg"
          alt="Profile"
          className="w-72 h-72 rounded-full object-cover border-4 border-blue-500 shadow-xl"
        />

        <div className="text-center md:text-left">
          <h2 className="text-4xl font-bold text-white mb-4">
            About <span className="text-blue-400">Me</span>
          </h2>

          <p className="text-gray-300 leading-relaxed max-w-xl">
            I am a passionate Full Stack Developer who enjoys building modern, responsive, and visually engaging web applications. I focus on writing clean, maintainable code and transforming complex ideas into smooth, user-friendly digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

export default About;
