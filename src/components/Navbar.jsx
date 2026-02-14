import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ChevronDown, GraduationCap, Users, Trophy, BookOpen,
  DollarSign, FolderOpen, Phone, Info, Home
} from 'lucide-react';
import CampusToggle from './CampusToggle';

const navLinks = [
  { label: 'Home', path: '/', icon: Home },
  {
    label: 'About',
    path: '/about',
    icon: Info,
    megaMenu: [
      { label: 'Our Story', path: '/about', desc: 'History & mission of Meritorious' },
      { label: 'Campus Life', path: '/about#campus', desc: 'Explore our modern facilities' },
      { label: 'Leadership', path: '/about#leadership', desc: 'Meet our board & management' },
    ],
  },
  {
    label: 'Academics',
    icon: GraduationCap,
    megaMenu: [
      { label: 'Faculty Directory', path: '/faculty', desc: 'Meet our expert teachers' },
      { label: 'Achievers Gallery', path: '/achievers', desc: 'CAIE Hall of Fame 2015–2024' },
      { label: 'Fee Structure', path: '/fee-structure', desc: 'Transparent fee details' },
    ],
  },
  { label: 'Admissions', path: '/admissions', icon: BookOpen },
  { label: 'Resources', path: '/resources', icon: FolderOpen },
  { label: 'Contact', path: '/contact', icon: Phone },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [campus, setCampus] = useState('pakistan');
  const [lastPath, setLastPath] = useState(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change (React-recommended "adjusting state during render" pattern)
  if (location.pathname !== lastPath) {
    setLastPath(location.pathname);
    if (lastPath !== null) {
      setIsOpen(false);
      setActiveMenu(null);
    }
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      {/* Top Bar */}
      <div className="bg-navy-900 text-white text-sm py-2">
        <div className="container-custom flex items-center justify-between">
          <p className="hidden sm:block">🎓 Admissions Open 2026-27 — Apply Now!</p>
          <div className="flex items-center gap-4 mx-auto sm:mx-0">
            <a href="tel:+924235761234" className="hover:text-gold-400 transition-colors">
              📞 +92-42-3576-1234
            </a>
            <a href="mailto:info@meritorious.edu.pk" className="hidden md:inline hover:text-gold-400 transition-colors">
              ✉️ info@meritorious.edu.pk
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="container-custom">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 md:w-12 md:h-12 bg-navy-900 rounded-xl flex items-center justify-center">
              <span className="text-gold-500 font-bold text-xl md:text-2xl font-heading">M</span>
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-navy-900 font-heading leading-tight">
                Meritorious
              </h1>
              <p className="text-[10px] md:text-xs text-navy-500 tracking-wider uppercase">
                High Schools
              </p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.megaMenu && setActiveMenu(link.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                {link.path && !link.megaMenu ? (
                  <Link
                    to={link.path}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      location.pathname === link.path
                        ? 'text-navy-900 bg-navy-100'
                        : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                    }`}
                  >
                    {link.label}
                  </Link>
                ) : (
                  <button
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center gap-1.5 ${
                      activeMenu === link.label
                        ? 'text-navy-900 bg-navy-100'
                        : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50'
                    }`}
                  >
                    {link.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeMenu === link.label ? 'rotate-180' : ''}`} />
                  </button>
                )}

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {link.megaMenu && activeMenu === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-1 w-72 bg-white rounded-xl shadow-2xl border border-navy-100 overflow-hidden"
                    >
                      <div className="p-2">
                        {link.megaMenu.map((item) => (
                          <Link
                            key={item.path}
                            to={item.path}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-navy-50 transition-colors group"
                          >
                            <div className="w-8 h-8 bg-gold-100 rounded-lg flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-gold-200 transition-colors">
                              <GraduationCap className="w-4 h-4 text-gold-700" />
                            </div>
                            <div>
                              <p className="text-sm font-semibold text-navy-900">{item.label}</p>
                              <p className="text-xs text-navy-500 mt-0.5">{item.desc}</p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* Right Section */}
          <div className="hidden lg:flex items-center gap-3">
            <CampusToggle selected={campus} onSelect={setCampus} />
            <Link to="/admissions" className="btn-gold text-sm px-4 py-2">
              Apply Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-navy-100 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/20 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
              style={{ top: '7rem' }}
            />
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white border-t border-navy-100 shadow-xl overflow-hidden"
            >
              <div className="container-custom py-4 space-y-1 max-h-[70vh] overflow-y-auto">
                <div className="pb-3 mb-3 border-b border-navy-100">
                  <CampusToggle selected={campus} onSelect={setCampus} />
                </div>
                {navLinks.map((link) => (
                  <div key={link.label}>
                    {link.megaMenu ? (
                      <>
                        <button
                          onClick={() =>
                            setActiveMenu(activeMenu === link.label ? null : link.label)
                          }
                          className="w-full flex items-center justify-between px-4 py-3 rounded-lg text-navy-700 hover:bg-navy-50 transition-colors"
                        >
                          <span className="flex items-center gap-3 font-medium">
                            <link.icon className="w-5 h-5 text-navy-400" />
                            {link.label}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 transition-transform ${
                              activeMenu === link.label ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {activeMenu === link.label && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: 'auto' }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-8 space-y-1 overflow-hidden"
                            >
                              {link.megaMenu.map((item) => (
                                <Link
                                  key={item.path}
                                  to={item.path}
                                  className="block px-4 py-2.5 rounded-lg text-sm text-navy-600 hover:bg-navy-50 hover:text-navy-900 transition-colors"
                                >
                                  {item.label}
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={link.path}
                        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                          location.pathname === link.path
                            ? 'bg-navy-100 text-navy-900'
                            : 'text-navy-700 hover:bg-navy-50'
                        }`}
                      >
                        <link.icon className="w-5 h-5 text-navy-400" />
                        {link.label}
                      </Link>
                    )}
                  </div>
                ))}
                <div className="pt-3 mt-3 border-t border-navy-100">
                  <Link to="/admissions" className="btn-gold w-full text-center">
                    Apply Now — 2026-27
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
