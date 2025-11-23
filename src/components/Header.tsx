import { motion } from "motion/react";
import { Flower2 } from "lucide-react";

export function Header() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/98 backdrop-blur-md shadow-lg"
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        <motion.div 
          className="flex items-center gap-3 cursor-pointer"
          onClick={() => scrollToSection('hero')}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.2 }}
        >
          <div className="w-10 h-10 flex items-center justify-center">
            <Flower2 className="w-8 h-8 text-gray-800" strokeWidth={1.5} />
          </div>
          <span className="text-2xl tracking-wide text-gray-900" style={{ fontFamily: 'Georgia, serif' }}>
            SUAVE
          </span>
        </motion.div>

        <nav className="hidden md:flex items-center gap-10">
          <button
            onClick={() => scrollToSection('hero')}
            className="text-sm tracking-wide text-gray-700 hover:text-gray-900 transition-colors relative group"
          >
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('services')}
            className="text-sm tracking-wide text-gray-700 hover:text-gray-900 transition-colors relative group"
          >
            Services
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('portfolio')}
            className="text-sm tracking-wide text-gray-700 hover:text-gray-900 transition-colors relative group"
          >
            Portfolio
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-sm tracking-wide text-gray-700 hover:text-gray-900 transition-colors relative group"
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gray-900 group-hover:w-full transition-all duration-300" />
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-3 bg-gray-900 text-white text-sm tracking-wide hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl hover:scale-105 duration-300"
          >
            Contact
          </button>
        </nav>
      </div>
    </motion.header>
  );
}