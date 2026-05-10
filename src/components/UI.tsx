/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

interface SectionHeaderProps {
  label: string;
  title: string;
  subtitle?: string;
  centered?: boolean;
  light?: boolean;
  isMainHeader?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  subtitle,
  centered = true,
  light = false,
  isMainHeader = false
}) => {
  const TitleTag = isMainHeader ? 'h1' : 'h2';
  return (
    <div className={`mb-16 ${centered ? 'text-center flex flex-col items-center' : 'text-left'}`}>
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="label-gold"
      >
        {label}
      </motion.span>
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="gold-divider"
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
      >
        <TitleTag className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl mb-6 ${light ? 'text-white' : 'text-primary-dark'}`}>
          {title}
        </TitleTag>
      </motion.div>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className={`text-lg max-w-2xl ${light ? 'text-white/70' : 'text-slate'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
};

export const ServiceCard: React.FC<{ service: any }> = ({ service }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="luxury-card group"
    >
      <div className="relative overflow-hidden mb-8 h-48 -mx-8 -mt-8">
        <img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-primary-dark/10 group-hover:bg-transparent transition-colors" />
      </div>
      <span className="font-serif text-3xl text-gold mb-4 block leading-none">{service.number}</span>
      <h4 className="text-xl mb-4 group-hover:text-gold transition-colors">{service.title}</h4>
      <p className="text-[14px] text-slate mb-6 line-clamp-2">
        {service.description}
      </p>
      <button className="text-teal-accent text-[13px] font-semibold uppercase tracking-wider relative group">
        Learn More
        <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-teal-accent transition-all duration-300 group-hover:w-full" />
      </button>
    </motion.div>
  );
};

export const TestimonialCard: React.FC<{ testimonial: any }> = ({ testimonial }) => {
  return (
    <div className="bg-white border-l-4 border-gold p-10 shadow-sm relative overflow-hidden">
      <div className="font-serif text-[100px] text-gold/10 absolute -top-4 -left-2 leading-none pointer-events-none">"</div>
      <div className="flex gap-1 mb-6">
        {[1, 2, 3, 4, 5].map((s) => (
          <span key={s} className="text-gold text-lg">★</span>
        ))}
      </div>
      <p className="font-serif italic text-xl text-slate mb-8 leading-relaxed relative z-10">
        "{testimonial.text}"
      </p>
      <div>
        <div className="font-semibold text-primary-dark">{testimonial.name}</div>
        <div className="text-[12px] text-teal-accent tracking-wider uppercase font-medium">{testimonial.procedure}</div>
      </div>
    </div>
  );
};
