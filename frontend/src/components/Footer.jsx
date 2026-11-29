import { Facebook, Twitter, Linkedin, Instagram, Phone, Mail, MapPin } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";


import footlogo from "../files/contact.png";
import bgPng from "../files/contact2.png"; // ✅ background image
import topStrip from "../files/lotus.jpg"; // <-- ⭐ apna tree wala png
import skills from "../components/Skills.jsx"

const Footer = () => {
  return (
    <>
      <div className="w-full overflow-hidden">


      </div>
      <footer
        className="relative text-black text-md bg-cover bg-top"
      // style={{ backgroundImage: `url(${bgPng})` }}
      >


        {/* Overlay with gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-green-500/40 to-green-600/60"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo & About */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex bg-white items-center h-16 w-16 shadow-lg">

            </div>
            <p className="text-gray-900 leading-relaxed">
              MERN Stack Developer passionate about building scalable and user-friendly web applications.
            </p>

          </div>

          {/* Contact Info */}
          <div>
            <h4  style={{ textShadow: "0 0 10px #1aac83, 0 0 20px #1aac83"}} className="text-lg font-semibold mb-2 md:col-span-2">Contact Info</h4>
            {/* Border line */}
            <span className="block w-auto h-[2px] bg-[#055e28] mb-4 relative overflow-hidden">
              <span className="absolute top-0 left-[-10%] w-4 h-2 bg-white rounded-sm animate-slide" />
            </span>

            <ul className="space-y-3 text-gray-900">
              <li className="flex items-start gap-2">
                <MapPin className="text-[#ffffff] w-5 h-5 " />
                <span>
                  Faridabad,Haryana
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="text-[#ffffff] w-5 h-5" />
                <span>poojaprajapati2417@gmail.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="text-[#ffffff] w-5 h-5" />
                <span>9579317113</span>
              </li>
            </ul>
          </div>

          {/* Menu Links */}
          <div>
            <h4 style={{ textShadow: "0 0 10px #1aac83, 0 0 20px #1aac83"}} className="text-lg font-semibold  mb-2 md:col-span-1">Quick Links</h4>
            {/* Border line */}
            <span className="block w-auto h-[2px] bg-[#055e28] mb-4 relative overflow-hidden">
              <span className="absolute top-0 left-[-10%] w-4 h-2 bg-white rounded-sm animate-slide" />
            </span>

            <ul className="space-y-2 text-gray-900">
              <li>
                <a href="#skills"  className="hover:text-[#ffffff]">Skills</a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#ffffff]">About</a>
              </li>
              <li>
                <a href="#project" className="hover:text-[#ffffff]">Projects</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#ffffff]">Contact</a>
              </li>
            </ul>
          </div>

         
          <div>
            <h4 style={{ textShadow: "0 0 10px #1aac83, 0 0 20px #1aac83"}} className="text-lg font-semibold mb-2 md:col-span-2">Lets's Connect</h4>
            {/* Border line */}
            <span className="block w-auto h-[2px] bg-[#055e28] mb-4 relative overflow-hidden">
              <span className="absolute top-0 left-[-10%] w-4 h-2 bg-white rounded-sm animate-slide" />
            </span>
            {/* <h3 className="text-lg font-semibold mb-2">Connect</h3> */}
            <div className="flex items-center justify-left gap-2  ">
              <Mail className="text-[#ffffff] w-5 h-5" />
              <h2 className="">poojaprajapati2417@gmail.com</h2>
            </div>
            <div className="flex flex-col items-left justify-left space-y-2 mt-2">
              <div className="flex items-center justify-left gap-2  ">
                <FaLinkedin className="text-white" />
                <a href="https://www.linkedin.com/in/pooja-prajapati1708/" className="hover:text-white">LinkedIn</a>
              </div>
              <div className="flex items-center justify-left gap-2  ">
                <FaGithub className="text-white" />
                <a href="https://github.com/Poojaprajapati2417" className="hover:text-white">GitHub</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="relative text-center text-gray-900 py-4 text-md border-t border-white/40">
          © {new Date().getFullYear()} All rights reserved.
        </div>


      </footer>
    </>

  );
};

export default Footer;
