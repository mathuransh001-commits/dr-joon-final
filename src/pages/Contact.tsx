/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { SectionHeader } from '@/src/components/UI';
import { PHONE, EMAIL, WHATSAPP, ADDRESS, BUSINESS_NAME, GOOGLE_MAPS_URL } from '@/src/constants';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';
import { SEO } from '@/src/components/SEO';

export const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const message = `Hello Dr. Joon's Dental Clinic,

I have an inquiry from your website:
*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email}
*Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-[80px]"
    >
      <SEO 
        title="Contact Us | Dr. Joon’s Dental Clinic Rohini"
        description="Book your consultation at Dr. Joon's Dental Clinic in Rohini. Contact us for the best dental care, smile transformations, and implants in Delhi."
      />
      <section className="section-padding bg-ivory">
        <div className="max-w-7xl mx-auto px-6">
          <SectionHeader
            label="Connect With Us"
            title="Get In Touch"
            subtitle="Have questions? Our team is here to assist you with every step of your dental journey."
            isMainHeader={true}
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Form */}
            <div className="luxury-card !p-12">
               <h3 className="text-3xl mb-8">Send Us a Message</h3>
               <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                   <label className="block text-[12px] uppercase tracking-wider font-semibold text-slate mb-2">Full Name</label>
                   <input 
                     type="text" 
                     name="name"
                     required
                     value={formData.name}
                     onChange={handleChange}
                     className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold focus:outline-none transition-colors" 
                     placeholder="John Doe" 
                   />
                 </div>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div>
                     <label className="block text-[12px] uppercase tracking-wider font-semibold text-slate mb-2">Phone Number</label>
                     <input 
                       type="tel" 
                       name="phone"
                       required
                       value={formData.phone}
                       onChange={handleChange}
                       className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold focus:outline-none transition-colors" 
                       placeholder="098715 60059" 
                     />
                   </div>
                   <div>
                     <label className="block text-[12px] uppercase tracking-wider font-semibold text-slate mb-2">Email Address</label>
                     <input 
                       type="email" 
                       name="email"
                       required
                       value={formData.email}
                       onChange={handleChange}
                       className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold focus:outline-none transition-colors" 
                       placeholder="john@example.com" 
                     />
                   </div>
                 </div>
                 <div>
                   <label className="block text-[12px] uppercase tracking-wider font-semibold text-slate mb-2">Message</label>
                   <textarea 
                     name="message"
                     required
                     rows={4} 
                     value={formData.message}
                     onChange={handleChange}
                     className="w-full bg-light-gray border border-border-gray px-4 py-4 focus:border-gold focus:outline-none transition-colors" 
                     placeholder="How can we help you?"
                   ></textarea>
                 </div>
                 <button type="submit" className="btn-primary w-full shadow-lg">Send Message</button>
               </form>
            </div>

            {/* Info */}
            <div className="flex flex-col gap-10">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 bg-gold/10 text-gold flex items-center justify-center shrink-0">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl mb-2">Our Destination</h4>
                    <p className="text-slate leading-relaxed mb-4">{BUSINESS_NAME}, {ADDRESS}</p>
                    <a 
                      href={GOOGLE_MAPS_URL} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-gold font-bold flex items-center gap-2 hover:underline"
                    >
                      Get Directions <ChevronRight size={16} />
                    </a>
                  </div>
                </div>
               <div className="flex items-start gap-6">
                 <div className="w-12 h-12 bg-gold/10 text-gold flex items-center justify-center shrink-0">
                   <Phone size={24} />
                 </div>
                 <div>
                   <h4 className="text-xl mb-2">Call Directly</h4>
                   <p className="text-slate leading-relaxed">{PHONE}</p>
                 </div>
               </div>
               <div className="flex items-start gap-6">
                 <div className="w-12 h-12 bg-gold/10 text-gold flex items-center justify-center shrink-0">
                   <Mail size={24} />
                 </div>
                 <div>
                   <h4 className="text-xl mb-2">General Inquiries</h4>
                   <p className="text-slate leading-relaxed">{EMAIL}</p>
                 </div>
               </div>
             </div>
           </div>
         </div>
       </section>
    </motion.div>
  );
};
