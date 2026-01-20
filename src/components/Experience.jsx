import React from "react";
import { experience } from "../data/experience";

const Experience = () => {
  return (
    <section
      id="experience"
      className="py-24 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-800"
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Practical <span className="text-blue-400">Experience</span>
        </h2>

        <div className="space-y-6">
          {experience.map((exp, index) => (
            <div
              key={index}
              className="p-6 bg-slate-900 rounded-xl border border-slate-700 hover:border-blue-500 transition"
            >
              <h3 className="font-bold text-xl text-white">
                {exp.role}
              </h3>
              <p className="text-gray-400">
                {exp.company} | {exp.duration}
              </p>
              <p className="mt-3 text-gray-300">
                {exp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
