/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from '@/src/components/UI';
import { DOCTOR_NAME, DOCTOR_TITLE, PHONE } from '@/src/constants';
import { SEO } from '@/src/components/SEO';

export const AboutPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[80px]"
    >
      <SEO 
        title="About Dr. Joon | Best Dentist in Rohini Delhi"
        description="Learn more about Dr. Abhinav Joon, the best dentist in Rohini, Delhi. Discover his 15+ years of clinical excellence and heritage of trust at Dr. Joon's Dental Clinic."
      />
      {/* Mini Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1576091160550-217359f4ecf8?q=80&w=2000&auto=format&fit=crop"
            alt="Medical Professional"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-dark/70" />
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="w-12 h-[1px] bg-gold mx-auto mb-6" />
          <h1 className="text-white text-4xl md:text-6xl mb-4">About Dr. Joon</h1>
          <p className="text-gold text-lg font-serif italic tracking-wider">Experience That Speaks For Itself.</p>
        </div>
      </section>

      {/* Deep Bio */}
      <section className="section-padding bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="aspect-[4/5] overflow-hidden border border-border-gray shadow-2xl relative">
              <img
                src="https://lh3.googleusercontent.com/d/1j689i8pATMZrS_dVxqvf5h-xUs3_QkAH"
                alt={DOCTOR_NAME}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 border-[20px] border-ivory/50 pointer-events-none" />
            </div>
            <div>
              <SectionHeader
                label="The Surgeon"
                title={DOCTOR_NAME}
                centered={false}
              />
              <div className="space-y-6 text-slate leading-relaxed">
                <p>
                  <span className="text-primary-dark font-semibold">Dr. Abhinav Joon</span> is the Principal Dental Surgeon at Dr. Joon’s Dental Clinic. With a distinguished career spanning over 15 years, he has dedicated his life to the pursuit of dental excellence in the heart of Delhi.
                </p>
                <p>
                  A Master in Dental Surgery (MDS) and a veteran of Delhi's premier government healthcare institutions, he previously served as a <span className="font-semibold">Resident Dental Surgeon at MAMC & LNJP Hospital</span>. His clinical expertise is further seasoned by his tenure at <span className="font-semibold">M.B. Hospital, Puth Khurd</span> and <span className="font-semibold">SRCH Hospital, Narela</span>.
                </p>
                <h4 className="text-xl text-primary-dark font-serif italic border-l-2 border-gold pl-6 py-2">
                  "Experience is the foundation of trust. My journey through Delhi's busiest government hospitals has given me a level of surgical precision and diagnostic insight that only comes from treating thousands of complex cases."
                </h4>
                <p>
                  Today, Dr. Joon brings that elite level of care to his private practice, combining the efficiency of government clinical training with the luxury and comfort of modern premium dentistry.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Values */}
      <section className="section-padding bg-light-gray">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10">
          <div className="luxury-card text-center flex flex-col items-center">
             <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-8">✦</div>
             <h3 className="text-2xl mb-4">Our Mission</h3>
             <p className="text-[14px] text-slate-500">To provide exceptional dental care combining clinical expertise with a luxurious, patient-centric experience.</p>
          </div>
          <div className="luxury-card text-center flex flex-col items-center">
             <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center text-gold mb-8">✦</div>
             <h3 className="text-2xl mb-4">Our Values</h3>
             <p className="text-[14px] text-slate-500">Integrity, Precision, and Warmth. We treat every patient like a guest in our own home.</p>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
