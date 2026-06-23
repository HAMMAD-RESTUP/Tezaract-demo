import {
  ArrowUpRight,
  BadgeCheck,
  Play,
  Quote,
  Star,
} from "lucide-react";

const testimonials = [
  {
    type: "video",
    name: "Faisal Huq",
    role: "CEO & Founder",
    company: "FormOle",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=88",
    videoHref: "#",
    quote:
      "Tezeract has strong software development capabilities and a clear understanding of complex AI requirements.",
    service: "AI Development",
    result: "Production-ready AI product",
  },
  {
    type: "text",
    name: "Pablo Sanchez",
    role: "CEO, AI Project",
    company: "Management Tool",
    image:
      "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&w=1000&q=88",
    quote:
      "Excellent service. The team planned the project carefully and kept me informed throughout every stage. Their communication and execution were outstanding.",
    service: "Product Strategy",
    result: "Clear and transparent delivery",
  },
  {
    type: "video",
    name: "Sarah Mitchell",
    role: "Product Director",
    company: "Nexwell",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1000&q=88",
    videoHref: "#",
    quote:
      "The team converted our initial concept into a production-ready AI platform through a smooth and transparent development process.",
    service: "AI Platform",
    result: "Faster product launch",
  },
  {
    type: "text",
    name: "Shefket Robellie",
    role: "CEO & Founder",
    company: "Voltox",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=88",
    quote:
      "I appreciate their teamwork and communication. Tezeract is always motivated, professional and focused on delivering meaningful results.",
    service: "Custom Software",
    result: "Reliable long-term partnership",
  },
];

export default function LeadersTestimonialsSection() {
  return (
    <section
      id="client-stories"
      className="relative overflow-hidden bg-white px-5 py-20 text-[#111111] sm:px-6 sm:py-24 lg:px-12 lg:py-32"
    >
      {/* Background decoration */}

      <div className="pointer-events-none absolute -right-56 top-0 h-[460px] w-[460px] rounded-full bg-[#ff5b35]/[0.03] blur-[150px]" />

      <div className="pointer-events-none absolute -bottom-60 -left-52 h-[450px] w-[450px] rounded-full bg-[#f7b500]/[0.03] blur-[150px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Section heading */}

        <div className="grid gap-8 border-b border-black/[0.08] pb-12 lg:grid-cols-[1fr_0.48fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black/45 sm:text-[12px]">
              <span className="h-2 w-2 rounded-full bg-[#ff5b35]" />

              Client success stories
            </div>

            <h2 className="max-w-[900px] text-[40px] font-medium leading-[1.03] tracking-[-0.055em] text-[#111111] sm:text-[54px] lg:text-[66px]">
              Trusted by leaders building

              <span className="block text-black/30">
                ambitious digital products.
              </span>
            </h2>
          </div>

          <div className="lg:pb-1">
            <p className="max-w-[520px] text-[15px] leading-7 text-black/50 sm:text-[16px]">
              Real experiences from companies that trusted our team to build
              intelligent products, scalable platforms and reliable
              automation solutions.
            </p>

            {/* Overall rating */}

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <div
                className="flex items-center gap-1"
                aria-label="4.8 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    size={17}
                    fill="currentColor"
                    strokeWidth={1.3}
                    className="text-[#f7b500]"
                  />
                ))}
              </div>

              <span className="h-4 w-px bg-black/10" />

              <p className="text-[12px] text-black/45">
                <span className="font-semibold text-[#111111]">
                  4.8/5
                </span>{" "}
                from 300+ reviews
              </p>
            </div>
          </div>
        </div>

        {/* Testimonial cards */}

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {testimonials.map((testimonial, index) => {
            const isVideo = testimonial.type === "video";

            return (
              <article
                key={testimonial.name}
                className="relative min-h-[470px] overflow-hidden rounded-[28px] border border-black/[0.075] bg-[#faf9f7] shadow-[0_18px_55px_rgba(17,17,17,0.055)] sm:min-h-[430px]"
              >
                <div className="grid h-full sm:grid-cols-[0.43fr_0.57fr]">
                  {/* Image panel */}

                  <div className="relative min-h-[250px] overflow-hidden bg-[#e6e6e6] sm:min-h-full">
                    <img
                      src={testimonial.image}
                      alt={`${testimonial.name}, ${testimonial.role} at ${testimonial.company}`}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 h-full w-full object-cover"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />

                    <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full border border-white/20 bg-black/25 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-white backdrop-blur-md">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5b35]" />

                      Client story
                    </div>

                    {isVideo && (
                      <a
                        href={testimonial.videoHref}
                        aria-label={`Watch ${testimonial.name} testimonial`}
                        className="absolute left-5 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#111111] shadow-[0_12px_30px_rgba(0,0,0,0.22)] transition-colors duration-300 hover:bg-[#ff5b35] hover:text-white"
                      >
                        <Play
                          size={17}
                          fill="currentColor"
                          className="ml-0.5"
                        />
                      </a>
                    )}

                    <div className="absolute bottom-5 left-5 right-5">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-white/55">
                        Business outcome
                      </p>

                      <p className="mt-2 max-w-[220px] text-[16px] font-medium leading-6 text-white">
                        {testimonial.result}
                      </p>
                    </div>
                  </div>

                  {/* Content panel */}

                  <div className="relative flex min-h-[430px] flex-col p-6 sm:p-7 lg:p-8">
                    {/* Decorative quote */}

                    <Quote
                      size={108}
                      strokeWidth={0.75}
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-6 -top-7 rotate-180 text-[#ff5b35]/[0.055]"
                    />

                    {/* Person details */}

                    <div className="relative flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-[17px] font-semibold tracking-[-0.02em] text-[#171717]">
                            {testimonial.name}
                          </h3>

                          <BadgeCheck
                            size={16}
                            fill="#ff5b35"
                            className="text-white"
                          />
                        </div>

                        <p className="mt-1.5 text-[12px] text-black/45">
                          {testimonial.role}
                        </p>

                        <p className="mt-0.5 text-[12px] font-medium text-black/65">
                          {testimonial.company}
                        </p>
                      </div>

                      <span className="text-[10px] font-semibold tracking-[0.14em] text-black/20">
                        0{index + 1}
                      </span>
                    </div>

                    {/* Stars */}

                    <div
                      className="relative mt-7 flex items-center gap-1"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <Star
                          key={starIndex}
                          size={15}
                          fill="currentColor"
                          strokeWidth={1.3}
                          className="text-[#f7b500]"
                        />
                      ))}
                    </div>

                    {/* Review */}

                    <blockquote className="relative mt-6 flex-1 text-[16px] leading-8 text-black/62">
                      “{testimonial.quote}”
                    </blockquote>

                    {/* Footer */}

                    <div className="relative mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.075] pt-5">
                      <span className="rounded-full bg-white px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.11em] text-black/45 shadow-[0_3px_12px_rgba(17,17,17,0.04)]">
                        {testimonial.service}
                      </span>

                      <span className="flex items-center gap-1.5 text-[10px] font-medium text-black/40">
                        <BadgeCheck
                          size={14}
                          className="text-[#ff5b35]"
                        />

                        Verified client
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

      </div>
    </section>
  );
}