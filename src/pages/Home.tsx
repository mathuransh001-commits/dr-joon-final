/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ChevronDown, Star, Award, ShieldCheck, Zap, Clock, ThumbsUp, MapPin, Phone, ChevronRight } from 'lucide-react';
import { SectionHeader, ServiceCard, TestimonialCard } from '@/src/components/UI';
import { SERVICES, TESTIMONIALS, TEAM, FAQS, HOURS, DOCTOR_NAME, DOCTOR_TITLE, PHONE, ADDRESS, CREDENTIALS, GOOGLE_MAPS_URL } from '@/src/constants';
import { SEO } from '@/src/components/SEO';

// --- Hero Section ---
const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-ivory/50">
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gold/5 blur-[120px] rounded-full -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary-dark/5 blur-[100px] rounded-full -ml-24 -mb-24" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="flex flex-col items-center"
        >
          <span className="text-gold text-[9px] font-bold tracking-[6px] uppercase mb-12 flex items-center gap-6">
            <span className="w-8 h-[1px] bg-gold/30" />
            Elite Clinical Excellence
            <span className="w-8 h-[1px] bg-gold/30" />
          </span>

          <h1 className="text-primary-dark text-4xl sm:text-7xl md:text-9xl lg:text-[140px] mb-8 lg:mb-12 leading-[0.9] font-serif tracking-tight">
            <span className="text-gold block mb-2 sm:mb-4 font-light italic">Dr. Joon’s</span>
            Dental Clinic
          </h1>

          <p className="text-slate/60 text-base md:text-xl max-w-2xl mx-auto mb-12 lg:mb-16 leading-relaxed font-light tracking-wide px-4">
            The <strong>Best Dental Clinic in Rohini</strong>. One of Delhi's most distinguished practices. <br className="hidden md:block" /> 
            <span className="text-primary-dark/80 font-medium italic">Where experience speaks for itself.</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-8 lg:gap-10 justify-center items-center">
            <Link to="/appointment" className="btn-primary !px-12 lg:!px-16 !py-5 lg:!py-6 shadow-2xl shadow-gold/10 hover:-translate-y-1 w-full sm:w-auto text-center">
              Book Consultation
            </Link>
            <div className="flex flex-col items-center sm:items-start group cursor-pointer">
              <span className="text-3xl lg:text-4xl font-serif text-primary-dark">58,400<span className="text-gold">+</span></span>
              <span className="text-[8px] lg:text-[9px] uppercase tracking-[3px] text-slate/40 font-bold">Happy Smiles</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// --- Welcome Section ---
const Welcome = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <SectionHeader
          label="Welcome"
          title="Where Dentistry Meets Artistry"
          centered={true}
        />
        <div className="relative pt-12">
          <span className="font-serif text-[120px] text-gold/10 absolute top-0 left-1/2 -translate-x-1/2 leading-none pointer-events-none">“</span>
          <p className="font-serif italic text-2xl md:text-3xl text-slate mb-12 leading-relaxed relative z-10">
            At Dr. Joon’s Dental Clinic, we believe that a perfect smile is the most beautiful thing you can wear. Dr. Abhinav Joon and our dedicated team combine clinical precision with genuine warmth to deliver dental experiences that go far beyond treatment — we craft confidence.
          </p>
          <div className="flex flex-col items-center gap-4">
            <div className="font-serif text-2xl text-primary-dark">{DOCTOR_NAME}</div>
            <div className="text-[12px] uppercase tracking-[3px] text-gold font-medium">{DOCTOR_TITLE}</div>
          </div>
        </div>

        <div className="mt-20 pt-16 border-t border-border-gray grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="flex flex-col items-center gap-4">
            <Zap className="text-gold" size={32} />
            <span className="text-[14px] font-semibold uppercase tracking-widest">Painless Procedures</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <Star className="text-gold" size={32} />
            <span className="text-[14px] font-semibold uppercase tracking-widest">Award-Winning Care</span>
          </div>
          <div className="flex flex-col items-center gap-4">
            <ShieldCheck className="text-gold" size={32} />
            <span className="text-[14px] font-semibold uppercase tracking-widest">Premium Materials</span>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- About Section ---
const AboutShort = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="order-2 lg:order-1">
          <SectionHeader
            label="Clinical Authority"
            title="Experience That Matters"
            subtitle="Led by the most experienced dentist in Delhi, providing world-class dental care."
            centered={false}
          />
          
          <div className="mb-10">
            <h3 className="text-4xl md:text-5xl font-serif text-primary-dark mb-2">
              <span className="text-gold">Dr. Joon</span> — A Legacy of Trust
            </h3>
            <div className="h-[1px] w-24 bg-gold/30 mb-8" />
          </div>

          <div className="space-y-6 text-slate/80 leading-relaxed text-base mb-12">
            {CREDENTIALS.map((cred, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-10 h-10 rounded-full border border-gold/20 flex items-center justify-center text-gold bg-gold/5 shrink-0 group-hover:bg-gold group-hover:text-white transition-all duration-500">
                  <Award size={16} />
                </div>
                <p className="border-b border-border-gray/30 pb-4 flex-grow">
                  {cred}
                </p>
              </div>
            ))}
          </div>

          <div className="p-8 bg-light-gray/50 border-l-4 border-gold mb-10 shadow-sm">
             <p className="font-serif italic text-2xl text-primary-dark leading-snug">
               "One of the most experienced dental professionals in Delhi — where experience speaks for itself."
             </p>
          </div>

          <Link to="/about" className="btn-primary group">
            Consult Dr. Joon
            <ChevronRight size={16} className="inline ml-2 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="relative order-1 lg:order-2">
          <div className="aspect-[4/5] overflow-hidden rounded-2xl shadow-[0_40px_100px_-20px_rgba(0,0,0,0.15)] bg-white p-4">
             <img
               src="https://lh3.googleusercontent.com/d/1j689i8pATMZrS_dVxqvf5h-xUs3_QkAH"
               alt="Dr. Abhinav Joon performing treatment"
               className="w-full h-full object-cover rounded-xl grayscale-[0.3] hover:grayscale-0 transition-all duration-1000"
             />
          </div>
          
          {/* Experience Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="absolute -bottom-10 -right-10 bg-white p-10 rounded-2xl shadow-2xl border border-border-gray/30 hidden md:block"
          >
             <div className="font-serif text-6xl text-gold mb-1">15+</div>
             <div className="text-[10px] uppercase tracking-[4px] text-slate/50 font-bold">Years of Elite Practice</div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Services Grid ---
const ServicesGrid = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Our Expertise"
          title="Comprehensive Dental Services in Rohini"
          subtitle="From your first check-up to a complete smile makeover in Delhi — all under one roof."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((s) => (
            <ServiceCard key={s.id} service={s} />
          ))}
        </div>
        <div className="mt-16 text-center">
          <Link to="/services" className="btn-secondary">
            View All Services
          </Link>
        </div>
      </div>
    </section>
  );
};

// --- The Experience ---
const Experience = () => {
  const experiences = [
    { title: "Pain-Free Dentistry", desc: "Advanced anesthesia and laser techniques ensure a completely comfortable experience." },
    { title: "Premium Materials", desc: "We use internationally certified implants, zirconia, and composite materials only." },
    { title: "Personalized Plans", desc: "Every smile is unique. Every plan we create is tailored specifically to you." },
    { title: "Single Sitting", desc: "Many of our treatments are designed to fit into a single, efficient appointment." },
    { title: "Transparent Pricing", desc: "No hidden costs, no surprises. Full clarity before any procedure begins." },
    { title: "Global Sterilization", desc: "NABH-grade hygiene and sterilization protocols across every instrument." },
  ];

  return (
    <section className="section-padding bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-20 items-center">
        <div className="lg:col-span-2">
          <SectionHeader
            label="The Experience"
            title="Why Discerning Patients Choose Us"
            centered={false}
            light={true}
          />
          <p className="text-white/70 mb-10 leading-relaxed text-lg">
            We've reimagined what a dental visit should feel like — serene, efficient, and completely centered on you.
          </p>
          <Link to="/appointment" className="btn-primary border-gold">
            Book Consultation
          </Link>
        </div>

        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 border border-white/10 hover:border-gold/50 transition-all group"
            >
              <div className="text-gold mb-4">✦</div>
              <h4 className="text-xl mb-3 group-hover:text-gold transition-colors">{exp.title}</h4>
              <p className="text-white/60 text-[14px] leading-relaxed">{exp.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Testimonials ---
const Testimonials = () => {
  return (
    <section className="section-padding bg-light-gray">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Patient Stories"
          title="What Our Patients Say"
        />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <TestimonialCard key={t.id} testimonial={t} />
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Timings & Map ---
const ContactInfo = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <SectionHeader
            label="Visiting Hours"
            title="We're Here When You Need Us"
            centered={false}
          />
          <div className="flex flex-col gap-4 mb-10">
            {HOURS.map((h) => (
              <div key={h.day} className={`flex justify-between items-center py-4 border-b border-border-gray ${h.isSpecial ? 'bg-gold/5 px-4 -mx-4' : ''}`}>
                <span className={`font-semibold text-primary-dark ${h.isSpecial ? 'text-gold' : ''}`}>{h.day}</span>
                <span className="text-slate text-right">
                  {h.morning} <br />
                  <span className={h.isSpecial ? 'text-gold-light font-medium' : ''}>{h.evening}</span>
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-gold/10 rounded-full flex items-center justify-center text-gold">
                 <Phone size={20} />
               </div>
               <div>
                 <div className="text-[10px] uppercase tracking-widest text-gold font-bold mb-1">Call Us</div>
                 <div className="text-xl font-bold text-primary-dark">{PHONE}</div>
               </div>
            </div>
            <Link to="/appointment" className="btn-primary w-full text-center">
              Book Appointment
            </Link>
          </div>
        </div>

        <div className="flex flex-col">
          <div className="h-[400px] bg-slate-200 border border-border-gray mb-8 grayscale hover:grayscale-0 transition-all duration-700">
             <iframe
               title="Clinic Location"
               src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3499.7029584764835!2d77.1117198!3d28.7039031!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03fd4a4039fb%3A0x2a0ca6751c6b026b!2sBright%20Smiles%20Dental%20Care!5e0!3m2!1sen!2sin!4v1715170000000!5m2!1sen!2sin"
               className="w-full h-full border-0"
               allowFullScreen
               loading="lazy"
             ></iframe>
          </div>
          <div className="luxury-card flex gap-6 items-start">
             <div className="w-12 h-12 bg-primary-dark text-white rounded-full flex items-center justify-center shrink-0">
               <MapPin size={20} />
             </div>
             <div>
               <h4 className="text-lg mb-2">Our Location</h4>
               <p className="text-slate leading-relaxed mb-6">
                 {ADDRESS}
               </p>
               <a 
                 href={GOOGLE_MAPS_URL} 
                 target="_blank" 
                 rel="noopener noreferrer" 
                 className="btn-secondary w-full text-center py-3 block"
               >
                 Get Directions
               </a>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Smile Transformations ---
const SmileTransformations = () => {
  const cases = [
    {
      title: "Case 1: Aesthetic Restoration",
      before: "https://lh3.googleusercontent.com/d/1LbmTZMbkle3MHfeW-wJgG5UmZKd-XPjL",
      after: "https://lh3.googleusercontent.com/d/1tCHnNUpsk6BLAifPK9IH-qlrVsUSSIUO",
    },
    {
      title: "Case 2: Orthodontic Correction",
      before: "https://lh3.googleusercontent.com/d/18UuttHxnOgk3knoj-oyE-bGBxd5fY3YB",
      after: "https://lh3.googleusercontent.com/d/1bhi_eJ_GDA-067nDX5KvEi3qssRH-_fv",
    },
    {
      title: "Case 3: Complete Smile Design",
      before: "https://lh3.googleusercontent.com/d/1O4O2JEhJNkp96F_Ex8HR3yQAvlLXy7fm",
      after: "https://lh3.googleusercontent.com/d/1YPnlkB1vdZUeRd3K87juwGsHoJ2KJ3IY",
    },
    {
      title: "Case 4: Full Arch Rehabilitation",
      before: "https://lh3.googleusercontent.com/d/1PWsyLubgOJkyidcTqGD1-Pi5G0c91FTl",
      after: "https://lh3.googleusercontent.com/d/1-g2Bfuw5rLJ2D-ZJO5rhNDDZ5ory2Hco",
    },
    {
      title: "Case 5: Advanced Bridge Work",
      before: "https://lh3.googleusercontent.com/d/1oIRcAIHoORqRJGTZnDK_kCUOVyxFZE3_",
      after: "https://lh3.googleusercontent.com/d/1oBHnKnwNxe2Hd96mr2iA736ZfI7Dgu4S",
    },
    {
      title: "Case 6: Aesthetic Crowns",
      before: "https://lh3.googleusercontent.com/d/1lG5taD51iUrDef08fhdDaNEOte9HZ_uf",
      after: "https://lh3.googleusercontent.com/d/1fwZZRh3K_jZwNA7Hqr9bIx1j-ebZE62b",
    }
  ];

  return (
    <section className="section-padding bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="The Transformation"
          title="Artistry in Every Smile"
          subtitle="Real results from real patients. Witness the power of clinical expertise and aesthetic precision."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {cases.map((cse, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-6"
            >
              <div className="relative group overflow-hidden bg-white p-3 rounded-2xl border border-border-gray/30 shadow-lg">
                <div className="flex flex-col gap-3">
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-light-gray relative">
                    <img src={cse.before} alt="Before" className="w-full h-full object-cover grayscale-[0.3]" />
                    <span className="absolute top-4 left-4 bg-black/50 text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 backdrop-blur-md rounded-full">Before</span>
                  </div>
                  <div className="aspect-[4/3] overflow-hidden rounded-xl bg-light-gray relative">
                    <img src={cse.after} alt="After" className="w-full h-full object-cover" />
                    <span className="absolute top-4 left-4 bg-gold text-white text-[10px] uppercase tracking-widest font-bold px-3 py-1 rounded-full shadow-lg">After Transformation</span>
                  </div>
                </div>
              </div>
              <div className="px-2">
                <h4 className="text-xl font-serif text-primary-dark">{cse.title}</h4>
                <div className="w-12 h-[1px] bg-gold/50 my-3" />
                <p className="text-[12px] text-slate/50 font-bold uppercase tracking-[3px]">Clinical Success</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 text-center">
           <Link to="/gallery" className="text-primary-dark font-bold text-sm tracking-widest hover:text-gold transition-colors flex items-center justify-center gap-3">
             VIEW COMPLETE GALLERY <ChevronRight size={18} />
           </Link>
        </div>
      </div>
    </section>
  );
};

// --- Our Team ---
const OurTeam = () => {
  return (
    <section className="section-padding bg-ivory">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeader
          label="Our Specialists"
          title="The Hands Behind Excellence"
          subtitle="Meet our elite team of specialists dedicated to providing the highest standard of clinical care."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {TEAM.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative w-full aspect-[4/5] mb-8 overflow-hidden rounded-2xl bg-white p-2 border border-border-gray/30 shadow-lg group-hover:shadow-2xl transition-all duration-500">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-xl grayscale-[0.8] group-hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-xl flex items-end justify-center p-6">
                   <p className="text-white text-[10px] uppercase tracking-[4px] font-bold">Clinical Specialist</p>
                </div>
              </div>
              <h4 className="text-2xl font-serif text-primary-dark mb-2">{member.name}</h4>
              <div className="text-[10px] uppercase tracking-[3px] text-gold font-bold mb-4">{member.role}</div>
              <div className="w-12 h-[1px] bg-gold/30 mb-4" />
              <p className="text-slate/60 text-[13px] leading-relaxed max-w-[200px]">{member.specialty}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Home Page ---
export const Home = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="overflow-hidden"
    >
      <SEO 
        title="Dr. Joon’s Dental Clinic | Best Dental Clinic in Rohini, Delhi"
        description="Experience the best dental care in Rohini at Dr. Joon's. Specializing in cosmetic dentistry, smile makeovers, and dental implants in Delhi with 15+ years expertise."
      />
      <Hero />
      <Welcome />
      <AboutShort />
      <SmileTransformations />
      <ServicesGrid />
      <Experience />
      <OurTeam />
      <Testimonials />
      <ContactInfo />
    </motion.div>
  );
};
