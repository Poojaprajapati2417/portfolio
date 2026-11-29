
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Code2,
  BriefcaseBusiness,
  UserRound,
  Layers3,
} from "lucide-react";

import mediconnect from "../files/Screenshot 2025-08-26 151214.png";
import workout from "../files/Screenshot 2025-07-01 172233.png";
import savyre from "../files/2__2_-removebg-preview (1).png";

import mywizbee from "../files/unnamed-removebg-preview (6).png";

const projects = [
    {
    id: 1,
    title: "Savyre",
    type: "Professional",
    subtitle: "AI-Powered Hiring Platform",
    description:
      "An AI-powered hiring platform that helps organizations evaluate technical candidates through customized coding assessments and intelligent evaluation workflows, alongside a VS Code/Cursor extension that guides developers through structured AI-assisted coding workflows.",
    
    image:savyre,
    contribution:
      "Contributed to application development, feature improvements, deployment, and ongoing production updates as part of the development team.",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "RTK Query",
      "Tailwind CSS",
    ],
    link:"https://savyre.com",
    // icon: Sparkles,
    visualLabel: "AI • Recruitment • Web Application",
  },
  {
    id: 2,
    title: "MyWizBee",
    type: "Professional",
    subtitle: "Web Application",
    description:
      "An AI-powered learning companion for children that turns everyday school learning into interactive voice conversations, quizzes, and personalized learning summaries for parents.",
    image:mywizbee,
      contribution:
      "Contributed to frontend and backend development using React, Node.js, Express, and PostgreSQL.",
    techStack: [
      "React",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma",
    ],
    link:"https://mywizbee.com",
    icon: Layers3,
    visualLabel: "Frontend • Backend • Database",
  },
  {
    id: 3,
    title: "MediConnect",
    type: "Personal",
    subtitle: "Full Stack Web Application",
    description:
      "A doctor-patient platform designed to simplify healthcare interactions through appointment management and seamless communication.",
    image: mediconnect,
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    status: "Under Development",
    featured: true,
  },
  {
    id: 4,
    title: "Workout Tracker",
    type: "Personal",
    subtitle: "Full Stack Web Application",
    description:
      "A fitness tracking application that allows users to log workouts, organize their fitness activities, and monitor their progress.",
    image: workout,
    techStack: ["React", "Node.js", "Express.js", "MongoDB", "CSS3"],
    link: "https://workout-frontend-omega.vercel.app/",
    featured: true,
  },
];

const filters = ["All", "Personal", "Professional"];

export default function ProjectSection() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.type === activeFilter);

  return (
    <section
      id="project"
      className="bg-[#111827] text-white px-5 sm:px-8 py-20"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-left mb-14">
          <p className="text-emerald-400 text-sm font-semibold tracking-[0.25em] uppercase mb-4">
            03 — Selected Work
          </p>

          <h2 className="text-4xl pb-6 md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
            Things I've <span className="text-emerald-400">Built.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl text-xl leading-relaxed">
            A collection of projects where I experiment with ideas,
            strengthen my development skills, and turn concepts into
            functional web applications.
          </p>
        </div>

        {/* Project Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2.5 rounded-full text-sm font-medium
                border transition-all duration-300
                ${activeFilter === filter
                  ? "bg-emerald-500 border-emerald-500 text-white shadow-lg shadow-emerald-500/20"
                  : "bg-[#182333] border-gray-700 text-gray-400 hover:border-emerald-500 hover:text-emerald-400"
                }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full mt-10">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
                className="rounded-2xl overflow-hidden bg-[#182333]
          border border-gray-700/70 hover:border-emerald-500/50
          transition-all duration-300"
              >
                {/* Screenshot on top */}
                <div className="h-56 sm:h-64 bg-[#0f172a] overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain p-4
              transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Information below */}
                <div className="p-6">
                  <p className="text-emerald-400 text-xs uppercase tracking-widest mb-3">
                    {project.type} Project
                  </p>

                  <h3 className="text-2xl font-bold mb-3">
                    {project.title}
                  </h3>

                  <p className="text-gray-400 text-sm leading-relaxed mb-5">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs px-3 py-1.5 rounded-md
                  bg-[#111827] border border-gray-700 text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-emerald-400 text-sm font-semibold
                hover:text-emerald-300"
                    >
                      View Live Project ↗
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        

      </div>
    </section>
  );
}
