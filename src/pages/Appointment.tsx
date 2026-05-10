/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SERVICES, WHATSAPP } from '@/src/constants';
import { SEO } from '@/src/components/SEO';

export const AppointmentPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    date: '',
    time: 'morning'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hello Dr. Joon's Dental Clinic,

I would like to book an appointment:
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Service:* ${formData.service}
*Date:* ${formData.date}
*Time:* ${formData.time === 'morning' ? 'Morning (9:30 AM – 1:30 PM)' : 'Evening (5:00 PM – 8:00 PM)'}

Please confirm if this slot is available.`;

    const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen py-32 flex items-center justify-center relative overflow-hidden"
    >
      <SEO 
        title="Book Appointment | Best Dental Clinic in Rohini"
        description="Schedule your visit at Dr. Joon's Dental Clinic in Rohini, Sector 3. Professional dental care, smile makeovers, and cosmetic dentistry in New Delhi."
      />
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1629909613654-28a3a7c4abd1?q=80&w=2000&auto=format&fit=crop"
          alt="Clinic Background"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ivory via-ivory/95 to-gold/20" />
      </div>

      <div className="relative z-10 w-full max-w-xl px-6">
        <div className="luxury-card shadow-2xl !p-12 md:!p-16">
          <div className="text-center mb-12">
            <span className="label-gold text-center block">Book Your Slot</span>
            <h1 className="text-4xl mb-4 text-primary-dark">Schedule a Consultation</h1>
            <p className="text-slate text-[14px]">Experience a higher standard of dental care.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold text-slate mb-2">Full Name</label>
                <input 
                  type="text" 
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold outline-none transition-all placeholder:text-slate/30" 
                  placeholder="John Doe" 
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold text-slate mb-2">Phone Number</label>
                <input 
                  type="tel" 
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold outline-none transition-all" 
                  placeholder="098715 60059" 
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-widest font-bold text-slate mb-2">Preferred Service</label>
              <select 
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold outline-none transition-all text-slate appearance-none cursor-pointer"
              >
                <option value="">Select a service</option>
                {SERVICES.map(s => <option key={s.id} value={s.title}>{s.title}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold text-slate mb-2">Preferred Date</label>
                <input 
                  type="date" 
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold outline-none transition-all text-slate" 
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-widest font-bold text-slate mb-2">Preferred Time</label>
                <select 
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold outline-none transition-all text-slate"
                >
                  <option value="morning">Morning (9:30 AM – 1:30 PM)</option>
                  <option value="evening">Evening (5:00 PM – 8:00 PM)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full py-5 text-[13px] tracking-[3px]">
              Confirm My Appointment
            </button>
          </form>

          <footer className="mt-12 pt-8 border-t border-border-gray flex flex-wrap justify-center gap-6 text-[10px] uppercase tracking-widest font-bold text-slate/40">
            <div className="flex items-center gap-2">✓ Professional Care</div>
            <div className="flex items-center gap-2">✓ Painless Procedures</div>
            <div className="flex items-center gap-2">✓ Certified Surgeons</div>
          </footer>
        </div>
      </div>
    </motion.div>
  );
};
