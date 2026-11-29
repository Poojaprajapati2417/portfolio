
import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import {
  Mail,
  MessageCircle,
  Send,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus(null);

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setStatus({
        success: false,
        message: "Please fill in all fields.",
      });
      return;
    }

    try {
      setIsSubmitting(true);

      const API_URL = process.env.REACT_APP_API_URL || "";

      const res = await axios.post(
        `${API_URL}/portfolio/contact`,
        formData
      );

      if (res.data.Status === "success") {
        setStatus({
          success: true,
          message: "Your message has been sent successfully!",
        });

        setFormData({
          name: "",
          email: "",
          message: "",
        });
      } else {
        setStatus({
          success: false,
          message: "Unable to send your message. Please try again.",
        });
      }
    } catch (error) {
      setStatus({
        success: false,
        message: "Something went wrong. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#111827] text-white py-24 px-5 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-teal-500/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-emerald-400 uppercase tracking-[0.25em] text-sm font-semibold mb-4">
            05 — Get In Touch
          </p>

          <h2 className="text-4xl pb-6 md:text-5xl lg:text-6xl font-bold leading-[1.15] tracking-tight">
            Let's Connect<span className="text-emerald-400">.</span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Have an opportunity, an interesting idea, or just want to talk
            about technology? I'd love to hear from you.
          </p>
        </motion.div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">

          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-between gap-10"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 text-sm mb-7">
                <Sparkles size={16} />
                Open to meaningful opportunities
              </div>

              <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-6">
                Have a project in mind?
                <br />
                <span className="text-emerald-400">
                  Let's make it happen.
                </span>
              </h3>

              <p className="text-gray-400 leading-relaxed max-w-lg">
                I'm always interested in connecting with people, exploring
                new ideas, and contributing to projects that create
                meaningful digital experiences.
              </p>
            </div>

            {/* Contact Highlights */}
            <div className="space-y-4">

              <a
                href="mailto:poojaprajapati2417@gmail.com"
                className="flex items-center gap-5 p-5 rounded-2xl bg-[#182333] border border-gray-700/50 hover:border-emerald-500/40 transition duration-300 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition">
                  <Mail size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-1">
                    Email
                  </h4>
                  <p className="text-sm text-gray-400 group-hover:text-emerald-400 transition">
                    poojaprajapati2417@gmail.com
                  </p>
                </div>
              </a>

              <a
                href="tel:+919579317113"
                className="flex items-center gap-5 p-5 rounded-2xl bg-[#182333] border border-gray-700/50 hover:border-emerald-500/40 transition duration-300 group"
              >
                <div className="w-12 h-12 shrink-0 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:bg-emerald-500/20 transition">
                  <MessageCircle size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-white mb-1">
                    Call Me
                  </h4>
                  <p className="text-sm text-gray-400 group-hover:text-emerald-400 transition">
                    +91 95793 17113
                  </p>
                </div>
              </a>

            </div>

            <div className="border-l-2 border-emerald-500 pl-5">
              <p className="text-gray-300 italic">
                "Great things start with a conversation."
              </p>
            </div>
          </motion.div>

          {/* Right Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#182333] border border-gray-700/50 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xl"
          >
            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-2">
                Send Me a Message
              </h3>
              <p className="text-gray-400 text-sm">
                Fill out the form below and I'll get back to you.
              </p>
            </div>

            {status && (
              <div
                role="status"
                aria-live="polite"
                className={`mb-6 p-4 rounded-xl text-sm border ${status.success
                  ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                  : "bg-red-500/10 text-red-400 border-red-500/30"
                  }`}
              >
                {status.message}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">

              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Your Name
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  autoComplete="name"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#111827] border border-gray-700 text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Email Address
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#111827] border border-gray-700 text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-gray-300 mb-2"
                >
                  Your Message
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  placeholder="Tell me about your idea or opportunity..."
                  required
                  className="w-full px-4 py-3.5 rounded-xl bg-[#111827] border border-gray-700 text-white placeholder-gray-500 outline-none transition focus:border-emerald-400 focus:ring-2 focus:ring-emerald-400/20 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex items-center justify-center gap-3 bg-emerald-500 hover:bg-emerald-400 disabled:opacity-60 disabled:cursor-not-allowed text-[#111827] font-semibold py-4 px-6 rounded-xl transition duration-300 hover:shadow-[0_0_20px_rgba(16,185,129,0.25)]"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && <Send size={18} />}
              </button>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default Contact;
