/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Clock, Menu, X, ChevronRight, MessageCircle, ArrowUp, MapPin } from 'lucide-react';
import { BUSINESS_NAME, PHONE, WHATSAPP, HOURS, GOOGLE_MAPS_URL, ADDRESS } from '@/src/constants';

// --- Header Component ---
export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 44);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Bar */}
      <div className="bg-primary-dark text-white py-2 px-4 hidden lg:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[12px] font-medium">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
            <span className="text-gold uppercase tracking-wider">Now Accepting New Patients — Book Your Smile Consultation</span>
          </div>
          <div className="flex items-center gap-6">
            <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="flex items-center gap-2 hover:text-gold transition-colors">
              <Phone size={14} className="text-gold" /> {PHONE}
            </a>
            <div className="flex items-center gap-2">
              <Clock size={14} className="text-gold" /> Mon–Sat: 9:30 AM – 8 PM
            </div>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <header
        className={`fixed top-0 lg:top-[44px] left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-ivory/95 backdrop-blur-md shadow-md py-3 lg:top-0' : 'bg-ivory/95 py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-baseline gap-3 group">
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg sm:text-2xl lg:text-3xl text-primary-dark tracking-tight">
                <span className="text-gold">Dr. Joon’s</span> Dental Clinic
              </span>
              <div className="flex items-center gap-2">
                <div className="h-[1px] flex-grow bg-gold/30" />
                <span className="text-[7px] sm:text-[9px] tracking-[2px] sm:tracking-[4px] text-slate/60 uppercase font-bold text-center">Elite Care Since 2010</span>
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-[13px] uppercase tracking-wider font-semibold transition-all duration-300 relative group py-2 ${
                  location.pathname === link.path ? 'text-primary-dark' : 'text-slate hover:text-primary-dark'
                }`}
              >
                {link.name}
                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-gold transition-all duration-300 ${
                    location.pathname === link.path ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-6">
            <Link to="/appointment" className="btn-primary text-center">
              Book Appointment
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="lg:hidden text-primary-dark p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu size={28} />
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-primary-dark text-white flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-16">
              <div className="font-serif text-2xl font-bold">Dr. Joon’s</div>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} className="text-gold" />
              </button>
            </div>

            <nav className="flex flex-col gap-8 text-center">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="font-serif text-4xl hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <div className="mt-auto flex flex-col gap-6 items-center">
              <Link
                to="/appointment"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-primary w-full text-center"
              >
                Book Appointment
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 lg:right-10 z-[40] flex items-center gap-4">
        {/* Call Button (Mobile & Desktop) */}
        <a
          href={`tel:${PHONE.replace(/\s/g, '')}`}
          className="w-14 h-14 bg-primary-dark rounded-full flex items-center justify-center text-white shadow-xl hover:bg-gold transition-all duration-300 group relative"
        >
          <Phone size={24} />
          <span className="absolute bottom-full mb-3 right-0 bg-white text-primary-dark text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-border-gray/30">
            Call Clinic
          </span>
        </a>

        {/* WhatsApp Button */}
        <a
          href={`https://wa.me/${WHATSAPP}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center text-white shadow-xl hover:scale-110 transition-transform group relative"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.067 2.877 1.215 3.076.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg>
          <span className="absolute bottom-full mb-3 right-0 bg-white text-primary-dark text-[10px] font-bold uppercase tracking-wider px-3 py-2 rounded shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none border border-border-gray/30">
            Chat with our team
          </span>
        </a>
      </div>
    </>
  );
};

// --- Footer Component ---
export const Footer = () => {
  return (
    <footer className="bg-primary-dark text-white border-t-[3px] border-gold">
      <div className="max-w-7xl mx-auto px-6 py-20 lg:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 lg:gap-8">
        {/* Brand */}
        <div>
          <div className="font-serif font-bold text-3xl mb-1">Dr. Joon’s</div>
          <div className="text-[10px] tracking-[6px] text-gold uppercase font-semibold mb-6">Dental Clinic</div>
          <p className="font-serif italic text-gold-light opacity-80 mb-6 leading-relaxed">"Experience that speaks for itself."</p>
          <p className="text-[13px] text-slate-400 mb-8 leading-relaxed">
            Experience world-class dental care in a calm, luxury environment. Led by Dr. Abhinav Joon.
          </p>
          <div className="flex items-start gap-3">
             <MapPin size={16} className="text-gold shrink-0 mt-1" />
             <a 
               href={GOOGLE_MAPS_URL} 
               target="_blank" 
               rel="noopener noreferrer" 
               className="text-[13px] text-white/60 hover:text-gold transition-colors leading-relaxed"
             >
               {ADDRESS}
             </a>
          </div>
        </div>

        {/* Timings */}
        <div>
          <h4 className="text-gold uppercase tracking-widest text-[14px] font-semibold mb-6 flex items-center gap-2">
            Clinic Timings
            <div className="h-[1px] flex-grow bg-white/10" />
          </h4>
          <div className="space-y-4 text-[13px] text-white/70">
            {HOURS.map((h) => (
              <div key={h.day} className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className={h.isSpecial ? 'text-gold-light' : ''}>{h.day}</span>
                <span className="text-right">
                  {h.morning} <br />
                  {h.evening !== 'Half Day' && h.evening}
                </span>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <a href={`tel:${PHONE.replace(/\s/g, '')}`} className="text-gold text-lg font-semibold hover:underline">{PHONE}</a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-gold uppercase tracking-widest text-[14px] font-semibold mb-6 flex items-center gap-2">
            Quick Links
            <div className="h-[1px] flex-grow bg-white/10" />
          </h4>
          <ul className="space-y-4 text-[13px] text-white/70">
            {['Home', 'About Dr. Joon', 'Our Services', 'Smile Gallery', 'Testimonials', 'Blog', 'Contact Us'].map((link) => (
              <li key={link}>
                <Link to="#" className="hover:text-gold transition-colors flex items-center gap-2 group">
                  <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="text-gold uppercase tracking-widest text-[14px] font-semibold mb-6 flex items-center gap-2">
            Our Services
            <div className="h-[1px] flex-grow bg-white/10" />
          </h4>
          <ul className="space-y-4 text-[13px] text-white/70">
            {['Smile Design', 'Dental Implants', 'Invisible Aligners', 'Teeth Whitening', 'Veneers', 'Root Canal'].map((link) => (
              <li key={link}>
                <Link to="#" className="hover:text-gold transition-colors flex items-center gap-2 group">
                  <ChevronRight size={12} className="opacity-0 group-hover:opacity-100 transition-all -ml-4 group-hover:ml-0" />
                  {link}
                </Link>
              </li>
            ))}
          </ul>
          <Link to="/appointment" className="btn-primary w-full text-center mt-10 block">
            Book Now
          </Link>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-[12px] text-white/40">
          <p>© 2026 Dr. Joon’s Dental Clinic. All rights reserved.</p>
          <div className="flex gap-8">
            <Link to="#" className="hover:text-gold">Privacy Policy</Link>
            <Link to="#" className="hover:text-gold">Terms of Service</Link>
            <Link to="#" className="hover:text-gold">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
