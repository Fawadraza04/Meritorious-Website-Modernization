import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, Facebook, Instagram, Youtube, Linkedin, ArrowUp } from 'lucide-react';

const footerLinks = {
  'Quick Links': [
    { label: 'About Us', path: '/about' },
    { label: 'Admissions', path: '/admissions' },
    { label: 'Fee Structure', path: '/fee-structure' },
    { label: 'Contact Us', path: '/contact' },
  ],
  'Academics': [
    { label: 'Faculty Directory', path: '/faculty' },
    { label: 'Achievers Gallery', path: '/achievers' },
    { label: 'Resource Hub', path: '/resources' },
    { label: 'Curriculum', path: '/about#curriculum' },
  ],
  'Campuses': [
    { label: 'Lahore Campus', path: '/contact' },
    { label: 'Islamabad Campus', path: '/contact' },
    { label: 'Faisalabad Campus', path: '/contact' },
    { label: 'UAE Campus', path: '/contact' },
  ],
};

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Youtube, href: '#', label: 'YouTube' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="bg-navy-900 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center">
                <span className="text-navy-900 font-bold text-2xl font-heading">M</span>
              </div>
              <div>
                <h3 className="text-xl font-bold font-heading">Meritorious</h3>
                <p className="text-xs text-navy-300 tracking-wider uppercase">High Schools</p>
              </div>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6 max-w-sm">
              A leading Cambridge-affiliated school network committed to nurturing future
              leaders through academic excellence, character building, and holistic
              development across Pakistan and UAE.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center hover:bg-gold-500 hover:text-navy-900 transition-all duration-300"
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="font-semibold text-gold-400 mb-4 font-heading">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="text-sm text-navy-300 hover:text-white hover:translate-x-1 transition-all duration-200 inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact Info Bar */}
        <div className="mt-12 pt-8 border-t border-navy-800 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center">
              <MapPin className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-navy-400">Head Office</p>
              <p className="text-sm text-navy-200">Lahore, Pakistan</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center">
              <Phone className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-navy-400">Call Us</p>
              <a href="tel:+924235761234" className="text-sm text-navy-200 hover:text-white transition-colors">
                +92-42-3576-1234
              </a>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-navy-800 rounded-lg flex items-center justify-center">
              <Mail className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <p className="text-xs text-navy-400">Email</p>
              <a href="mailto:info@meritorious.edu.pk" className="text-sm text-navy-200 hover:text-white transition-colors">
                info@meritorious.edu.pk
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="container-custom py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-navy-400">
            © {new Date().getFullYear()} Meritorious High Schools. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-navy-400 hover:text-white transition-colors"
          >
            Back to top <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
