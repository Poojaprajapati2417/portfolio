
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  Rocket,
  BrainCircuit,
  Database,
  ArrowUpRight,
  Layers3,
} from "lucide-react";

const experiences = [
  {
    company: "Finalrope Soft Solutions",
    role: "Full Stack Developer",
    period: " Nov 2025 - Present",
    location: "Mohali, Punjab",
    type: "Professional Experience",
    description:
      "Contributing to the development and deployment of modern web applications, working across frontend interfaces, backend services, and database-driven features.",

    responsibilities: [


      "Developed and maintained full-stack applications using React.js, JavaScript, Node.js, Express.js, and MongoDB.",
      "Built authentication, onboarding, subscription management, and role-based access control (RBAC) workflows.",
      "Integrated third-party APIs, including Greenhouse, Lever, Stripe, and GitHub, to extend product functionality.",
      "Integrated OpenAI APIs for AI-powered assessments, evaluation workflows, and application features.",
      "Designed database schemas, models, REST APIs, and business logic to support application workflows.",
      "Contributed to VS Code/Cursor extension development, including metadata forms, Context7 integration, and browser-to-IDE authentication.",
      "Worked on debugging, testing, feature enhancements, and production deployment across multiple products."
    ],
    technologies: [
      "JavaScript",
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "GitHub",
      "stripe",
      "Git",
    ],
  },
];

const Experience = () => {
  return (
    <section
      id="experience"
      className="relative w-full bg-[#111827] text-white
      py-24 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Background glow */}
      <div className="absolute top-20 left-0 w-72 h-72
        bg-emerald-500/10 blur-[130px] rounded-full
        pointer-events-none"
      />

      <div className="relative max-w-7xl mx-auto">

        {/* Section heading */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-6">
            <span className="w-8 h-[2px] bg-emerald-400" />
            <span className="text-emerald-400 text-sm font-semibold
              tracking-[0.25em] uppercase">
              02 — Career Journey
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl
            font-bold tracking-tight">
            Experience &
            <span className="text-transparent bg-clip-text
              bg-gradient-to-r from-emerald-400 to-teal-300">
              {" "}Growth.
            </span>
          </h2>

          <p className="mt-6 text-gray-400 text-xl max-w-2xl leading-relaxed">
            My professional journey, shaped by hands-on development, collaboration, and continuous learning.
          </p>
        </div>

        {/* Experience timeline */}
        <div className="relative">

          {/* Timeline line */}
          <div className="absolute left-[15px] md:left-[23px]
            top-8 bottom-0 w-px bg-gradient-to-b
            from-emerald-400/70 via-emerald-400/20 to-transparent"
          />

          {experiences.map((exp, index) => (
            <div key={exp.company} className="relative pl-12 md:pl-16">

              {/* Timeline dot */}
              <div className="absolute left-[7px] md:left-[15px]
                top-8 w-[17px] h-[17px] rounded-full
                bg-[#111827] border-[3px] border-emerald-400
                shadow-[0_0_15px_rgba(52,211,153,0.5)]"
              />

              {/* Main experience card */}
              <div className="bg-[#182333] border border-white/10
                rounded-3xl p-6 md:p-10
                hover:border-emerald-400/30 transition-all duration-500">

                {/* Company header */}
                <div className="flex flex-col md:flex-row
                  md:items-start md:justify-between gap-6">

                  <div className="flex gap-4 items-start">

                    <div className="w-14 h-14 shrink-0 rounded-2xl
                      bg-emerald-400/10 border border-emerald-400/20
                      flex items-center justify-center">
                      <BriefcaseBusiness
                        size={27}
                        className="text-emerald-400"
                      />
                    </div>

                    <div>
                      <span className="text-emerald-400 text-xs
                        font-semibold tracking-widest uppercase">
                        {exp.type}
                      </span>

                      <h3 className="text-2xl md:text-3xl
                        font-bold mt-2">
                        {exp.company}
                      </h3>

                      <p className="text-gray-400 text-lg mt-1">
                        {exp.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 md:flex-col
                    md:items-end">

                    <span className="flex items-center gap-2
                      text-sm text-gray-300 bg-white/5
                      px-3 py-2 rounded-lg">
                      <CalendarDays size={15}
                        className="text-emerald-400" />
                      {exp.period}
                    </span>

                    <span className="flex items-center gap-2
                      text-sm text-gray-400">
                      <MapPin size={15}
                        className="text-emerald-400" />
                      {exp.location}
                    </span>

                  </div>
                </div>

                {/* Introduction */}
                <p className="text-gray-400 leading-relaxed
                  mt-8 text-lg max-w-3xl">
                  {exp.description}
                </p>



                {/* Responsibilities */}
                <div className="mt-10">

                  <h4 className="flex items-center gap-2
                    text-sm font-semibold tracking-widest
                    uppercase text-gray-300 mb-5">
                    <Code2 size={17}
                      className="text-emerald-400" />
                    Roles & Contributions
                  </h4>

                  <div className="grid grid-cols-1 md:grid-cols-2
                    gap-x-8 gap-y-4">

                    {exp.responsibilities.map((item, i) => (
                      <div key={i} className="flex gap-3 items-start">
                        <span className="mt-2 w-1.5 h-1.5
                          rounded-full bg-emerald-400 shrink-0" />

                        <p className="text-gray-400 text-sm
                          leading-relaxed">
                          {item}
                        </p>
                      </div>
                    ))}

                  </div>
                </div>

                {/* Technologies */}
                <div className="mt-10 pt-7 border-t border-white/10">

                  <h4 className="text-xs font-semibold
                    tracking-widest uppercase text-gray-500 mb-4">
                    Technologies & Tools
                  </h4>

                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-2 text-xs md:text-sm
                        rounded-lg bg-white/[0.04]
                        border border-white/10 text-gray-300
                        hover:text-emerald-400
                        hover:border-emerald-400/30
                        transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            </div>
          ))}
        </div>



      </div>
    </section>
  );
};

export default Experience;
