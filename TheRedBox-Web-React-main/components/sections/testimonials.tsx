'use client';

import { useState, useEffect, useRef } from 'react';
import type { CmsTestimonial } from '@/lib/cms-api';

interface TestimonialsSectionProps {
  testimonials?: CmsTestimonial[];
}

const CLOUDINARY_BASE_URL = 'https://res.cloudinary.com/dzdeqpivt/';

function resolveAssetUrl(value?: string | null) {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('data:')) {
    return value;
  }
  const normalized = value.startsWith('/') ? value.slice(1) : value;
  return `${CLOUDINARY_BASE_URL}${normalized}`;
}

export function TestimonialsSection({ testimonials = [] }: TestimonialsSectionProps) {
  const sectionRef = useRef(null);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.querySelectorAll('[data-animate]').forEach((el, idx) => {
            setTimeout(() => {
              el.classList.add('animate-fade-in-up');
            }, idx * 100);
          });
        }
      });
    }, { threshold: 0.1 });

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const testimonialItems = testimonials.length > 0
    ? testimonials.map((testimonial) => ({
        text: testimonial.review,
        author: testimonial.name,
        role: 'Happy Customer',
        image: resolveAssetUrl(testimonial.image_url || (testimonial as any).image || ''),
      }))
    : [];

  if (testimonialItems.length === 0) {
    return null;
  }

  return (
    <section className="w-full py-20 md:py-32 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="text-red-600 text-sm font-semibold mb-4">HAPPY MOMENTS WITH REDBOX</p>
          <h2 className="text-4xl md:text-5xl font-bold">
            Stories shared by those who dined with us
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center" ref={sectionRef}>
          <div data-animate className="rounded-2xl overflow-hidden h-96 opacity-0">
            <img
              src={testimonialItems[current].image}
              alt="Dining experience"
              className="w-full h-full object-cover"
            />
          </div>

          <div data-animate className="opacity-0">
            <div className="text-7xl text-red-600 font-bold mb-6">''</div>

            <p className="text-lg text-gray-200 mb-8 leading-relaxed">
              {testimonialItems[current].text}
            </p>

            <div className="mb-8">
              <p className="text-xl font-bold text-white">{testimonialItems[current].author}</p>
              <p className="text-gray-400">{testimonialItems[current].role}</p>
            </div>

            <div className="flex gap-2">
              {testimonialItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrent(idx)}
                  className={`h-2 rounded-full transition ${
                    idx === current ? 'bg-red-600 w-8' : 'bg-gray-600 w-2'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
