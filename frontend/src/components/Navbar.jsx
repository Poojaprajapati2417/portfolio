
import { useState, useEffect } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#project" },
    { name: "Experience", href: "#experience" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navItems
        .map((item) => document.querySelector(item.href))
        .filter(Boolean);

      let currentSection = "Home";

      sections.forEach((section) => {
        if (window.scrollY >= section.offsetTop - 180) {
          currentSection =
            navItems.find((item) => item.href === `#${section.id}`)?.name ||
            currentSection;
        }
      });

      setActive(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const handleNavClick = (name) => {
    setActive(name);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`max-w-7xl mx-auto px-5 sm:px-8 transition-all duration-500 ${
            scrolled
              ? "bg-[#182333]/95 backdrop-blur-xl border border-gray-700/60 shadow-xl rounded-2xl"
              : "bg-[#182333]/70 backdrop-blur-md border border-gray-700/40 rounded-2xl"
          }`}
        >
          <div className="h-[72px] flex items-center justify-between">

            {/* Logo */}
            <a
              href="#hero"
              onClick={() => handleNavClick("Home")}
              className="text-xl sm:text-2xl font-bold tracking-tight text-white"
            >
              Pooja<span className="text-emerald-400">.</span>
            </a>

            {/* Desktop Links */}
            <div className="hidden md:flex items-center gap-8 lg:gap-10">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => handleNavClick(item.name)}
                  className={`relative py-2 text-sm lg:text-base font-medium transition-colors duration-300 ${
                    active === item.name
                      ? "text-emerald-400"
                      : "text-gray-300 hover:text-emerald-400"
                  }`}
                >
                  {item.name}

                  {active === item.name && (
                    <motion.span
                      layoutId="activeNav"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-emerald-400 rounded-full"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </a>
              ))}
            </div>

            {/* Contact Button */}
            <a
              href="#contact"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-500 text-[#111827] font-semibold text-sm hover:bg-emerald-400 hover:shadow-[0_0_18px_rgba(16,185,129,0.25)] transition-all duration-300"
            >
              Let's Talk
              <ArrowUpRight size={16} />
            </a>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden text-gray-200 hover:text-emerald-400 transition"
            >
              <Menu size={27} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#111827]/98 backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between px-6 h-20 border-b border-gray-800">
              <a
                href="#hero"
                onClick={() => handleNavClick("Home")}
                className="text-2xl font-bold text-white"
              >
                Pooja<span className="text-emerald-400">.</span>
              </a>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close navigation menu"
                className="text-gray-300 hover:text-emerald-400 transition"
              >
                <X size={28} />
              </button>
            </div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.35 }}
              className="flex flex-col px-8 pt-12 gap-3"
            >
              {navItems.map((item, index) => (
                <motion.a
                  key={item.name}
                  href={item.href}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.07 }}
                  onClick={() => handleNavClick(item.name)}
                  className={`py-4 border-b border-gray-800 text-xl font-medium transition-colors ${
                    active === item.name
                      ? "text-emerald-400"
                      : "text-gray-300 hover:text-emerald-400"
                  }`}
                >
                  <span className="flex items-center justify-between">
                    {item.name}
                    {active === item.name && (
                      <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    )}
                  </span>
                </motion.a>
              ))}

              <a
                href="#contact"
                onClick={() => handleNavClick("Contact")}
                className="mt-8 flex items-center justify-center gap-2 py-4 rounded-xl bg-emerald-500 text-[#111827] font-semibold hover:bg-emerald-400 transition"
              >
                Let's Talk
                <ArrowUpRight size={18} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
