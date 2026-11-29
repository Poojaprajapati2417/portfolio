import React from 'react'
import bg from "../files/aboutbg.jpg"
import bg1 from "../files/programming-code-cocodingbg.avif"

import {
  Terminal,
  Code2,
  BrainCircuit,
  ArrowUpRight,
} from "lucide-react";

const AboutMe = () => {
  return (
    <section
      id="about"
      className="relative w-full py-24 px-6 md:px-12 lg:px-20 bg-[#0d1117] text-white overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-7xl mx-auto">

        {/* Section label */}
        <div className="flex items-center gap-3 mb-12">
          <span className="w-8 h-[2px] bg-emerald-400"></span>
          <span className="text-emerald-400 text-sm font-semibold tracking-[0.25em] uppercase">
            01 — Get to know me
          </span>
        </div>

        {/* Main introduction */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-center">

          {/* Left content */}
          <div className="lg:col-span-3">

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
              Engineering ideas.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">
                Creating impact.
              </span>
            </h2>

            <p className="mt-8 text-gray-400 text-lg md:text-xl leading-relaxed max-w-2xl">
              I'm a Full Stack Developer passionate about building
              modern applications and meaningful digital products.
              I enjoy developing end-to-end solutions, solving
              complex problems, and exploring how emerging
              technologies like AI can shape the future of software.
            </p>

            {/* Technology tags */}
            <div className="flex flex-wrap gap-3 mt-8">
              {[
                "React",
                "Node.js",
                "Express",
                "MongoDB",
                "AI Integration",
              ].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 rounded-full border border-white/10
                  bg-white/[0.03] text-gray-300 text-sm
                  hover:border-emerald-400/50 hover:text-emerald-400
                  transition-all duration-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right visual panel */}
          <div className="lg:col-span-2">
            <div className="relative group">

              <div className="absolute inset-0 bg-gradient-to-br
                from-emerald-500/20 to-teal-500/5 blur-2xl
                opacity-50 group-hover:opacity-100 transition duration-500"
              />

              <div className="relative bg-[#141b23] border border-white/10
                rounded-3xl p-8 md:p-10 min-h-[280px] flex flex-col
                justify-center items-center text-center
                hover:border-emerald-400/30 transition-all duration-500">

                <div className="w-20 h-20 rounded-2xl bg-emerald-400/10
                  border border-emerald-400/20 flex items-center
                  justify-center mb-6">
                  <Terminal
                    size={38}
                    className="text-emerald-400"
                  />
                </div>

                <h3 className="text-2xl font-bold tracking-tight">
                  {"<Developer />"}
                </h3>

                <p className="text-gray-500 mt-3 text-sm tracking-wide">
                  Building · Learning · Innovating
                </p>

                <div className="mt-8 flex items-center gap-2 text-emerald-400 text-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Always exploring what's next
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* Focus areas */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20">

          {/* Card 1 */}
          <div className="group relative bg-[#141b23] border border-white/10
            rounded-2xl p-7 md:p-9 hover:border-emerald-400/40
            transition-all duration-300">

            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10
                flex items-center justify-center">
                <Code2 size={25} className="text-emerald-400" />
              </div>

            </div>

            <h3 className="text-xl md:text-2xl font-semibold mt-7">
              Full Stack Development
            </h3>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Building end-to-end web applications with modern
              frontend technologies, robust backend systems,
              and efficient database architectures.
            </p>
          </div>

          {/* Card 2 */}
          <div className="group relative bg-[#141b23] border border-white/10
            rounded-2xl p-7 md:p-9 hover:border-emerald-400/40
            transition-all duration-300">

            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-xl bg-emerald-400/10
                flex items-center justify-center">
                <BrainCircuit
                  size={25}
                  className="text-emerald-400"
                />
              </div>

            
            </div>

            <h3 className="text-xl md:text-2xl font-semibold mt-7">
              AI & Emerging Technologies
            </h3>

            <p className="text-gray-400 mt-3 leading-relaxed">
              Exploring AI integration, intelligent workflows,
              and emerging technologies to create smarter
              and more capable digital experiences.
            </p>
          </div>

        </div>

      

      </div>
    </section>
  );
};

export default AboutMe;



