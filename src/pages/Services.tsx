/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader, ServiceCard } from '@/src/components/UI';
import { SERVICES } from '@/src/constants';
import { SEO } from '@/src/components/SEO';

export const ServicesPage = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[80px]"
    >
      <SEO 
        title="Our Services | Dental Clinic in Rohini Sector 3, Delhi"
        description="Comprehensive dental services in Rohini including cosmetic dentistry, teeth whitening, implants, and orthodontics. Trusted care at Dr. Joon's Dental Clinic."
      />
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=2000&auto=format&fit=crop"
            alt="Dental Services"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-primary-dark/70" />
        </div>
        <div className="relative z-10 text-center px-6">
          <div className="w-12 h-[1px] bg-gold mx-auto mb-6" />
          <h1 className="text-white text-4xl md:text-6xl mb-4">Our Services</h1>
          <p className="text-gold text-lg font-serif italic tracking-wider">A Legacy of Excellence in Every Detail.</p>
        </div>
      </section>

      <section className="section-padding bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="What We Do"
            title="Advanced Clinical Solutions"
            subtitle="Explore our comprehensive range of treatments designed to restore, enhance, and protect your oral health."
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
