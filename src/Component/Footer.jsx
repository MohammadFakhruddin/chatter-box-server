import { FaFacebookF, FaTwitter, FaInstagram, FaGithub } from "react-icons/fa";
import logo from "../assets/Chatterbox logo.png";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-300 py-8 px-6 mt-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 items-center text-center md:text-left">
        {/* Logo + Description */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <img src={logo} alt="Chatterbox Logo" className="w-32" />
          <p className="text-sm text-gray-400">
            Connect, share & grow with Chatterbox.
          </p>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center md:justify-center gap-6 text-sm font-medium">
          <a href="#" className="hover:text-[#5EEAD4] transition">About</a>
          <a href="#" className="hover:text-[#5EEAD4] transition">Contact</a>
          <a href="#" className="hover:text-[#5EEAD4] transition">Terms</a>
          <a href="#" className="hover:text-[#5EEAD4] transition">Privacy</a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center md:justify-end gap-5 text-2xl">
          <a href="#" className="hover:text-[#5EEAD4] transition">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-[#5EEAD4] transition">
            <FaTwitter />
          </a>
          <a href="#" className="hover:text-[#5EEAD4] transition">
            <FaInstagram />
          </a>
          <a href="#" className="hover:text-[#5EEAD4] transition">
            <FaGithub />
          </a>
        </div>
      </div>

      {/* Bottom Line */}
      <div className="text-center text-gray-500 text-xs mt-8 border-t border-gray-700 pt-4">
        © {new Date().getFullYear()} Chatterbox. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
