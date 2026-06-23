"use client";

import {
  BadgeCheck,
  Quote,
  Star,
} from "lucide-react";

const testimonials = [
  {
    name: "Daniel Carter",
    role: "Founder",
    company: "Nexora",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=240&q=85",
    quote:
      "Their advanced understanding of AI and Machine Learning helped us turn a complex idea into a reliable product. Every delivery was on time, clearly communicated and technically accurate.",
    service: "AI Development",
  },
  {
    name: "Adeel Khan",
    role: "Chief Executive Officer",
    company: "Worklyn",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=240&q=85",
    quote:
      "Working with Tezeract never felt like dealing with an outside agency. Their team worked closely with us, understood our goals and became a genuine extension of our product team.",
    service: "Product Automation",
  },
  {
    name: "Michael Anderson",
    role: "Co-Founder",
    company: "ScaleUp",
    image:
      "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=240&q=85",
    quote:
      "The team was knowledgeable, transparent and focused on outcomes. They delivered exactly what they promised while continuously suggesting smarter ways to improve our platform.",
    service: "Custom Software",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white px-5 py-20 text-[#111111] sm:px-6 sm:py-24 lg:px-12 lg:py-32"
    >
      {/* Soft background details */}

      <div className="pointer-events-none absolute -right-52 top-0 h-[440px] w-[440px] rounded-full bg-[#ff5b35]/[0.03] blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-60 -left-52 h-[460px] w-[460px] rounded-full bg-[#f7b500]/[0.035] blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Section Header */}

        <div className="mx-auto max-w-[990px] text-center">
          <div className="mb-6 inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black/45 sm:text-[12px]">
            <span className="h-2 w-2 rounded-full bg-[#ff5b35]" />

            Client experiences
          </div>

          <h2 className="text-[39px] font-medium leading-[1.04] tracking-[-0.055em] text-[#111111] sm:text-[54px] lg:text-[66px]">
            What founders say about

            <span className="block text-black/30">
              working with our team.
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-[760px] text-[15px] leading-7 text-black/50 sm:text-[17px] sm:leading-8">
            We simplify complex challenges and build reliable AI products.
            These stories reflect how our team helps businesses launch faster,
            improve operations and scale with confidence.
          </p>

          {/* Overall Rating */}

          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-x-3 gap-y-2 rounded-full border border-black/[0.08] bg-[#fafafa] px-5 py-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, index) => (
                <Star
                  key={index}
                  size={17}
                  fill="currentColor"
                  strokeWidth={1.4}
                  className="text-[#f7b500]"
                />
              ))}
            </div>

            <span className="hidden h-4 w-px bg-black/10 sm:block" />

            <span className="text-[13px] font-semibold text-[#222222]">
              4.9/5
            </span>

            <span className="text-[12px] text-black/40">
              from verified client reviews
            </span>
          </div>
        </div>

        {/* Testimonial Cards */}

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {testimonials.map((testimonial, index) => (
            <article
              key={testimonial.name}
              className="relative flex min-h-[430px] flex-col overflow-hidden rounded-[26px] border border-black/[0.075] bg-white p-7 shadow-[0_18px_55px_rgba(17,17,17,0.055)] sm:p-8"
            >
              {/* Decorative Quote */}

              <Quote
                size={118}
                strokeWidth={0.8}
                aria-hidden="true"
                className="pointer-events-none absolute -right-7 -top-7 rotate-180 text-black/[0.025]"
              />

              {/* Profile Information */}

              <div className="relative flex items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-4">
                  <div className="relative h-[68px] w-[68px] shrink-0">
                    <span className="absolute -inset-[3px] rounded-full bg-[#f7b500]/20" />

                    <img
                      src={testimonial.image}
                      alt={`${testimonial.name}, ${testimonial.role} at ${testimonial.company}`}
                      loading="lazy"
                      className="relative h-full w-full rounded-full object-cover ring-4 ring-white"
                    />

                    <span className="absolute bottom-0 right-0 flex h-5 w-5 items-center justify-center rounded-full bg-white shadow-[0_4px_12px_rgba(0,0,0,0.14)]">
                      <BadgeCheck
                        size={15}
                        fill="#ff5b35"
                        className="text-white"
                      />
                    </span>
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-[16px] font-semibold tracking-[-0.015em] text-[#171717]">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-[12px] text-black/45">
                      {testimonial.role}
                    </p>

                    <p className="mt-0.5 text-[12px] font-medium text-black/65">
                      {testimonial.company}
                    </p>
                  </div>
                </div>

                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-black/[0.08] bg-[#fafafa] text-black/25">
                  <Quote size={16} fill="currentColor" />
                </span>
              </div>

              {/* Review Rating */}

              <div className="relative mt-7 flex items-center justify-between">
                <div
                  className="flex items-center gap-1"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, starIndex) => (
                    <Star
                      key={starIndex}
                      size={15}
                      fill="currentColor"
                      strokeWidth={1.4}
                      className="text-[#f7b500]"
                    />
                  ))}
                </div>

                <span className="text-[11px] font-medium tracking-[0.1em] text-black/25">
                  0{index + 1}
                </span>
              </div>

              {/* Review Text */}

              <blockquote className="relative mt-6 flex-1 text-[16px] leading-7 text-black/60 sm:text-[17px] sm:leading-8">
                “{testimonial.quote}”
              </blockquote>

              {/* Card Footer */}

              <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.07] pt-5">
                <span className="rounded-full bg-[#f6f6f6] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.11em] text-black/45">
                  {testimonial.service}
                </span>

                <span className="flex items-center gap-1.5 text-[11px] font-medium text-black/40">
                  <BadgeCheck
                    size={14}
                    className="text-[#ff5b35]"
                  />

                  Verified client
                </span>
              </div>
            </article>
          ))}
        </div>

    
      </div>
    </section>
  );
}