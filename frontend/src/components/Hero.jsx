
import React from "react";
import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";
import { ArrowUpRight, Download } from "lucide-react";

import profileimg from "../files/WhatsApp Image 2026-11-24 at 7.46.45 PM.jpeg";
import Resume from "../files/PoojakumariPrajapatiResume(1).pdf";

const Hero = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center bg-[#111827] text-white px-5 sm:px-8 lg:px-12 pt-28 pb-20 overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-emerald-500/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-teal-500/10 blur-[130px] rounded-full pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-10 items-center">

        {/* Left: Introduction */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center lg:text-left order-2 lg:order-1"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-7">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Hello, I'm
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-extrabold tracking-tight font-['Sora'] leading-tight">
            Pooja
            <span className="block text-emerald-400">
              Prajapati<span className="text-white">.</span>
            </span>
          </h1>

          <div className="flex items-center justify-center lg:justify-start gap-3 mt-7 mb-6">
            <span className="w-10 h-[2px] bg-emerald-400" />

            <p className="text-emerald-400 text-sm sm:text-base font-semibold tracking-[0.15em] uppercase">
              Full Stack Developer
            </p>
          </div>

          <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-gray-200 mb-5 min-h-[42px]">
            I build{" "}
            <span className="text-emerald-400">
              <Typewriter
                words={[
                  "Web Applications.",
                  "Digital Experiences.",
                  "Scalable Solutions.",
                ]}
                loop={0}
                cursor
                cursorStyle="|"
                typeSpeed={75}
                deleteSpeed={45}
                delaySpeed={1500}
              />
            </span>
          </h2>

          <p className="text-gray-400 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 mb-9">
            I build modern web applications and explore AI-powered
            solutions using technologies like{" "}
            <span className="text-gray-200 font-medium">
              React, Node.js, Express, and MongoDB.
            </span>{" "}
            Passionate about turning ideas into functional products,
            solving problems, and continuously learning new technologies.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
            <a
              href={Resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full bg-emerald-500 text-[#111827] font-semibold hover:bg-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-full border border-emerald-500/50 text-emerald-400 font-semibold hover:bg-emerald-500/10 hover:border-emerald-400 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto"
            >
              Contact Me
              <ArrowUpRight size={18} />
            </a>
          </div>
        </motion.div>

        {/* Right: Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, x: 40 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="order-1 lg:order-2 flex justify-center items-center"
        >
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[390px] md:h-[390px]">

            {/* Glow behind image */}
            <div className="absolute inset-0 rounded-full bg-emerald-400/20 blur-3xl scale-90" />

            {/* Decorative ring */}
            <div className="absolute inset-0 rounded-full border border-emerald-400/30 scale-105" />
            <div className="absolute inset-[-12px] rounded-full border border-dashed border-emerald-400/20" />

            {/* Profile Image */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-[5px] border-[#182333] shadow-[0_0_35px_rgba(16,185,129,0.2)]">
              <img
                src={profileimg}
                alt="Pooja Prajapati"
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Floating decoration */}
            <div className="absolute -bottom-3 -right-3 w-16 h-16 rounded-2xl bg-[#182333] border border-emerald-500/30 flex items-center justify-center shadow-xl">
              <span className="text-emerald-400 text-2xl font-bold">
                {"</>"}
              </span>
            </div>

            <div className="absolute top-8 -left-5 w-4 h-4 rounded-full bg-emerald-400 shadow-[0_0_15px_#34d399]" />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default Hero;
