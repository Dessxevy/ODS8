import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Início', path: '/' },
  { name: 'Sobre ODS 8', path: '/sobre' },
  { name: 'Seus Direitos', path: '/direitos' },
  { name: 'Denunciar', path: '/denunciar' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <div className="fixed w-full z-50 px-4 md:px-6 pt-6">
      <nav className="container mx-auto bg-[#F8F4F5]/90 backdrop-blur-md rounded-2xl shadow-sm border border-[#A21942]/10 py-4 px-6">

        {/* Top bar */}
        <div className="flex justify-between items-center">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-[#A21942] rounded-lg flex items-center justify-center text-white font-bold">
              8
            </div>

            <span className="font-bold text-xl tracking-tight text-[#1A1A1A]">
              Justiça<span className="text-[#A21942]">Trabalhista</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-all duration-200 hover:text-[#A21942] hover:scale-105 ${
                  location.pathname === link.path
                    ? 'text-[#A21942] border-b-2 border-[#A21942] pb-1'
                    : 'text-[#1A1A1A]/70'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* CTA botão */}
          <Link
            to="/denunciar"
            className="hidden md:block bg-[#A21942] text-white px-5 py-2 rounded-xl text-sm font-bold hover:bg-[#7A1332] transition-colors shadow-sm"
          >
            Denunciar
          </Link>

          {/* Mobile button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#1A1A1A]"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden bg-[#F8F4F5] mt-2 rounded-2xl shadow-lg border border-[#A21942]/10 overflow-hidden"
          >
            <div className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-base font-bold py-2 transition-colors ${
                    location.pathname === link.path
                      ? 'text-[#A21942]'
                      : 'text-[#1A1A1A]/70'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}