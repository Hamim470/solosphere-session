import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-100 py-8">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Left Section */}
        <div className="text-center md:text-left">
          <h2 className="text-xl font-bold">SoloSphere</h2>
          <p className="text-stone-300 mt-1 text-sm">
            &copy; {new Date().getFullYear()} SoloSphere. All rights reserved.
          </p>
        </div>

        {/* Middle Section - Links */}
        <div className="flex gap-6">
          <Link to="/" className="hover:text-stone-300 transition">
            Home
          </Link>
          <Link to="/about" className="hover:text-stone-300 transition">
            About
          </Link>
          <Link to="/contact" className="hover:text-stone-300 transition">
            Contact
          </Link>
          <Link to="/terms" className="hover:text-stone-300 transition">
            Terms
          </Link>
        </div>

        {/* Right Section - Socials */}
        <div className="flex gap-4">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-300 transition">
            Facebook
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-300 transition">
            Twitter
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-stone-300 transition">
            Instagram
          </a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
