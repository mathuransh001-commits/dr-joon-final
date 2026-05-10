/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Service {
  id: string;
  number: string;
  title: string;
  description: string;
  slug: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  procedure: string;
  text: string;
  rating: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  image: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface BusinessHours {
  day: string;
  morning: string;
  evening: string;
  isSpecial?: boolean;
}
