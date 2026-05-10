/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Service, Testimonial, TeamMember, FAQItem, BusinessHours } from './types';

export const BUSINESS_NAME = "Dr. Joon’s Dental Clinic";
export const TAGLINE = "Where Experience Speaks for Itself.";
export const DOCTOR_NAME = "Dr. Abhinav Joon";
export const DOCTOR_TITLE = "Principal Dental Surgeon";
export const PHONE = "098715 60059";
export const WHATSAPP = "919871560059";
export const EMAIL = "hello@drjoonsdental.in";
export const ADDRESS = "Flat No. 2, Pocket C, 12, Sector 3, Sector 3C, Rohini, New Delhi, Delhi 110085";
export const GOOGLE_MAPS_URL = "https://www.google.com/maps/place/Bright+Smiles+Dental+Care/@28.7039031,77.1139085,17z/data=!3m1!4b1!4m6!3m5!1s0x390d03fd4a4039fb:0x2a0ca6751c6b026b!8m2!3d28.7039031!4d77.1139085!16s%2Fg%2F1hm1v4djp";

export const CREDENTIALS = [
  "BDS from MDU Rohtak, 2007 Batch",
  "Diploma in Advanced Dental Implantology",
  "Extensive Government Clinical Experience (2007 - 2010)",
  "Former Resident Dental Surgeon at MAMC & LNJP Hospital, Delhi",
  "Earlier associated with M.B. Hospital and S.R.C.H. Hospital, right in Delhi",
  "Established Private Practice in 2011",
  "Active Senior Life Member, Indian Dental Association since 2011"
];

export const SERVICES: Service[] = [
  {
    id: "1",
    number: "01",
    title: "Smile Design & Makeover",
    description: "Complete aesthetic transformation tailored to your facial features and personality.",
    slug: "smile-design",
    image: "https://lh3.googleusercontent.com/d/1j689i8pATMZrS_dVxqvf5h-xUs3_QkAH"
  },
  {
    id: "2",
    number: "02",
    title: "Dental Implants",
    description: "Permanent, natural-looking tooth replacement using premium titanium implants.",
    slug: "dental-implants",
    image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "3",
    number: "03",
    title: "Invisible Aligners",
    description: "Straighten your teeth discreetly with cutting-edge clear aligner technology.",
    slug: "invisible-aligners",
    image: "https://lh3.googleusercontent.com/d/1AcFpj2y-aLhhysv6llJV0dexzuiUNnAQ"
  },
  {
    id: "4",
    number: "04",
    title: "Teeth Whitening",
    description: "Professional-grade whitening for a visibly brighter, confident smile in one session.",
    slug: "teeth-whitening",
    image: "https://lh3.googleusercontent.com/d/1VaG28m6mOkVjwByRWso0KoNHCXTqo5Ox"
  },
  {
    id: "5",
    number: "05",
    title: "Veneers & Laminates",
    description: "Ultra-thin porcelain shells that transform the color, shape, and alignment of teeth.",
    slug: "veneers",
    image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "6",
    number: "06",
    title: "Root Canal Treatment",
    description: "Comfortable, painless root canal procedures using advanced rotary techniques.",
    slug: "root-canal",
    image: "https://lh3.googleusercontent.com/d/11pVAtgBTUTSjeWC9Z_Wazc2HEsUFB1RR"
  },
  {
    id: "7",
    number: "07",
    title: "Dental Crowns & Bridges",
    description: "Precision-crafted zirconia crowns and bridges that restore strength and aesthetics.",
    slug: "dental-crowns-bridges",
    image: "https://lh3.googleusercontent.com/d/1-X8Uidz_Z0qZnQBxFXWRhUHbJH65sdMs"
  },
  {
    id: "8",
    number: "08",
    title: "Orthodontics & Braces",
    description: "Traditional metal, ceramic, and lingual brace solutions for all ages.",
    slug: "orthodontics",
    image: "https://lh3.googleusercontent.com/d/1mF8CFW6m1qnVjEr7gEPEFUgRjoz7MFp5"
  },
  {
    id: "9",
    number: "09",
    title: "Pediatric Dentistry",
    description: "Gentle, child-friendly dental care that makes every young patient feel safe.",
    slug: "pediatric-dentistry",
    image: "https://lh3.googleusercontent.com/d/1ukjZi9B9j0ybgfku3UQqpgRrlXNFV-DV"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Priya S.",
    procedure: "Veneers & Whitening",
    text: "Dr. Joon transformed my smile completely. I went in nervous and came out with the most beautiful veneers I've ever seen. The clinic is spotless and the team is so gentle.",
    rating: 5
  },
  {
    id: "2",
    name: "Rahul M.",
    procedure: "Invisible Aligners",
    text: "After years of hiding my smile, Dr. Joon's invisible aligners changed everything. Professional, painless, and the results exceeded every expectation.",
    rating: 5
  },
  {
    id: "3",
    name: "Sunita K.",
    procedure: "Smile Design",
    text: "The best dental experience I've ever had. Not just in India — anywhere. The attention to detail and patient care here is truly world-class.",
    rating: 5
  }
];

export const TEAM: TeamMember[] = [
  {
    id: "1",
    name: "Dr. Abhinav Joon",
    role: "Founder & Chief Dental Surgeon",
    specialty: "Implantology & Smile Design",
    image: "https://lh3.googleusercontent.com/d/1bXSACzak5frP3dOzgB6rMIQWqnDueQo3"
  },
  {
    id: "2",
    name: "Dr. Siddharth Bhatia",
    role: "Specialist Orthodontist",
    specialty: "Orthodontics",
    image: "https://lh3.googleusercontent.com/d/1zVQyer3wrhB2aeYdkR_mKkALrmK757y_"
  },
  {
    id: "3",
    name: "Dr. Shrey Suri",
    role: "Specialist Prosthodontist",
    specialty: "Prosthodontics",
    image: "https://lh3.googleusercontent.com/d/19dNIaaLrjYSl7BGWfV3FpA7-hmt0SfTW"
  },
  {
    id: "4",
    name: "Dr. Sanchit Goyal",
    role: "Oral & Maxillofacial Surgeon",
    specialty: "Oral Surgery",
    image: "https://lh3.googleusercontent.com/d/121Xs3ttICYbU55IjbrhL6-dn5OKsN1Ke"
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "1",
    question: "Is the treatment painful?",
    answer: "We use advanced local anesthesia, laser techniques, and sedation options to ensure all procedures are completely comfortable. Most patients are surprised by how painless the experience is."
  },
  {
    id: "2",
    question: "How long do dental implants last?",
    answer: "With proper care, dental implants can last a lifetime. We use internationally certified implants with proven long-term success rates."
  },
  {
    id: "3",
    question: "What are invisible aligners?",
    answer: "Invisible aligners are clear, removable trays that straighten teeth without braces. They work for most mild-to-moderate alignment issues."
  }
];

export const HOURS: BusinessHours[] = [
  { day: "Tuesday", morning: "9:30 AM – 1:30 PM", evening: "5:00 – 8:00 PM" },
  { day: "Wednesday", morning: "9:30 AM – 1:30 PM", evening: "5:00 – 8:00 PM" },
  { day: "Thursday", morning: "9:30 AM – 1:30 PM", evening: "5:00 – 8:00 PM" },
  { day: "Friday", morning: "9:30 AM – 1:30 PM", evening: "5:00 – 8:00 PM" },
  { day: "Saturday", morning: "9:30 AM – 1:30 PM", evening: "5:00 – 8:00 PM" },
  { day: "Sunday", morning: "9:30 AM – 12:30 PM", evening: "Half Day", isSpecial: true },
  { day: "Monday", morning: "9:30 AM – 1:30 PM", evening: "5:00 – 8:00 PM" }
];
