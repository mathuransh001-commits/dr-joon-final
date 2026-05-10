/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from '@/src/components/UI';
import { SEO } from '@/src/components/SEO';

export const GalleryPage = () => {
  const images = [
    "https://lh3.googleusercontent.com/d/137kWmAyUCO7kNd-mIEqit2DXlhbeuYpj",
    "https://lh3.googleusercontent.com/d/1j689i8pATMZrS_dVxqvf5h-xUs3_QkAH",
    "https://lh3.googleusercontent.com/d/1-Bmi9roawNrmX0IRm2yL3dRt7eSXTRp8",
    "https://lh3.googleusercontent.com/d/1DBnJ9O5gN-u74tz_Miat_n7jrJ5OB8v-",
    "https://lh3.googleusercontent.com/d/1cA4VkRijT0mDg0AK5-PiDNwo3naYR8s7",
    "https://lh3.googleusercontent.com/d/1NjdM0aACoeNZA3khcs8QCskUFEJ17Jk_",
    "https://lh3.googleusercontent.com/d/1LbeWj8XbgEPZy7nQqOvMpoGDQDr5OGxY"
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[80px]"
    >
      <SEO 
        title="Gallery | Step Into Luxury at Dr. Joon's"
        description="Experience a visual journey through one of the best dental clinics in Rohini. Take a look at our sophisticated clinical environment."
      />
      <section className="section-padding bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="The Practice"
            title="Step Into Luxury"
            subtitle="Take a look at our sophisticated clinical environment, designed for your comfort and premium dental care."
            isMainHeader={true}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((src, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="aspect-square overflow-hidden border border-border-gray relative group cursor-pointer"
              >
                <img src={src} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-primary-dark/0 group-hover:bg-primary-dark/20 transition-all flex items-center justify-center">
                  <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity font-serif text-2xl">View Details</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </motion.div>
  );
};
