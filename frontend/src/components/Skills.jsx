
import React, { useState } from "react";
import { skillsData } from "../data";
import {
  Cpu,
  Code2,
  Layers3,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const Skills = () => {
  const categories = Object.keys(skillsData);
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <section
      id="skills"
      className="relative w-full bg-[#111827] text-white
      py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0 w-72 h-72
        bg-emerald-500/10 blur-[130px] rounded-full
        pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto">

        {/* Heading */}
        <div className="mb-14">

          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-emerald-400" />
            <span className="text-emerald-400 text-sm font-semibold
              tracking-[0.25em] uppercase">
              04 — Technical Expertise
            </span>
          </div>

          <div className="grid grid-cols-1  gap-8
            items-end">

            <h2 className="text-4xl md:text-5xl lg:text-6xl
              font-bold tracking-tight leading-tight">
              Tools I use.
              <br />
              <span className="text-transparent bg-clip-text
                bg-gradient-to-r from-emerald-400 to-teal-300">
                Technologies I explore.
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed
              max-w-xl lg:pb-2">
              A growing technical toolkit shaped by hands-on
              development, experimentation, and building
              real-world applications.
            </p>

          </div>
        </div>

        {/* Main skills container */}
        <div className="bg-[#182333] border border-white/10
          rounded-3xl p-6 md:p-10">

          {/* Category heading */}
          <div className="flex flex-col md:flex-row
            md:items-center justify-between gap-5 mb-9">

            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10
                flex items-center justify-center">
                <Layers3 className="text-emerald-400" size={24} />
              </div>

              <div>
                <h3 className="text-xl font-semibold">
                  Technical Stack
                </h3>
                <p className="text-gray-500 text-sm mt-1">
                  Technologies across my development workflow
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 text-sm
              text-gray-400">
              <Sparkles size={16} className="text-emerald-400" />
              Always learning & evolving
            </div>

          </div>

          {/* Category tabs */}
          <div className="flex flex-wrap gap-3 mb-8 pb-7
            border-b border-white/10">

            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className={`px-5 py-2.5 rounded-xl text-sm
                  font-medium transition-all duration-300
                  border ${
                    activeTab === category
                      ? "bg-emerald-400 text-gray-950 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.15)]"
                      : "bg-white/[0.03] text-gray-400 border-white/10 hover:border-emerald-400/40 hover:text-white"
                  }`}
              >
                {category}
              </button>
            ))}

          </div>

          {/* Skills grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2
            lg:grid-cols-3 gap-4">

            {skillsData[activeTab]?.map((skill, index) => (
              <div
                key={`${activeTab}-${index}`}
                className="group flex items-center justify-between
                  gap-3 bg-[#111827] border border-white/[0.07]
                  rounded-xl px-5 py-4
                  hover:border-emerald-400/40
                  hover:bg-emerald-400/[0.04]
                  transition-all duration-300"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 shrink-0 rounded-lg
                    bg-emerald-400/10 flex items-center
                    justify-center">
                    <Code2 size={18}
                      className="text-emerald-400" />
                  </div>

                  <span className="text-gray-200 font-medium
                    text-sm md:text-base">
                    {skill}
                  </span>
                </div>

                <ArrowUpRight
                  size={17}
                  className="text-gray-600 shrink-0
                    group-hover:text-emerald-400
                    group-hover:translate-x-0.5
                    group-hover:-translate-y-0.5
                    transition-all duration-300"
                />
              </div>
            ))}

          </div>

        </div>

        {/* Bottom tagline */}
        <div className="mt-10 pt-7 border-t border-white/10
          flex flex-col sm:flex-row justify-between gap-4">

         

          <p className="text-emerald-400 text-sm font-semibold
            tracking-widest">
            LEARN. BUILD. IMPROVE.
          </p>

        </div>

      </div>
    </section>
  );
};

export default Skills;
