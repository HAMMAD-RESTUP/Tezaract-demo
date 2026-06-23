import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BrainCircuit,
  ChartNoAxesCombined,
  ChartSpline,
  Languages,
  ScanEye,
  Sparkles,
  Workflow,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "AI Development",
    icon: BrainCircuit,
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=90",
    description:
      "We design and build custom AI products from concept to deployment. Our team integrates models into your existing systems so the solution works with your data and workflows.",
    outcome:
      "Clear roadmap, staged delivery and measurable return on investment.",
    detailsHref: "/services/ai-development",
    buyHref: "/contact-us?service=ai-development",
    detailsLabel: "View service details",
  },
  {
    number: "02",
    title: "Machine Learning",
    icon: ChartNoAxesCombined,
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=90",
    description:
      "We create predictive models that transform historical data into reliable forecasts for inventory planning, churn prediction and pricing optimization.",
    outcome:
      "Faster decisions, improved forecasting and better resource planning.",
    detailsHref: "/services/machine-learning",
    buyHref: "/contact-us?service=machine-learning",
    detailsLabel: "View service details",
  },
  {
    number: "03",
    title: "AI Agents & Agentic AI",
    icon: Bot,
    image:
      "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1200&q=90",
    description:
      "We develop autonomous agents that plan, act and coordinate multi-step tasks with minimal human oversight, from research to customer follow-up.",
    outcome:
      "Less manual work and more time for high-value business activities.",
    detailsHref: "/services/agentic-ai",
    buyHref: "/contact-us?service=agentic-ai",
    detailsLabel: "Get service info",
  },
  {
    number: "04",
    title: "Business Process Automation",
    icon: Workflow,
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=90",
    description:
      "We combine AI with automation to remove repetitive work across operations, including invoice processing, data entry, approvals and reporting.",
    outcome:
      "Major time savings, fewer errors and lower operating costs.",
    detailsHref: "/services/process-automation",
    buyHref: "/contact-us?service=process-automation",
    detailsLabel: "Get service info",
  },
  {
    number: "05",
    title: "Natural Language Processing",
    icon: Languages,
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=90",
    description:
      "We enable systems to understand, classify and generate human language for document processing, multilingual support, search and summarization.",
    outcome:
      "Process large volumes of text in seconds instead of hours.",
    detailsHref: "/services/natural-language-processing",
    buyHref: "/contact-us?service=natural-language-processing",
    detailsLabel: "View service details",
  },
  {
    number: "06",
    title: "Computer Vision",
    icon: ScanEye,
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=90",
    description:
      "We build systems that analyze images and videos to automate inspections, detect anomalies and extract important visual information.",
    outcome:
      "Improved quality control, fewer inspection errors and higher throughput.",
    detailsHref: "/services/computer-vision",
    buyHref: "/contact-us?service=computer-vision",
    detailsLabel: "View service details",
  },
  {
    number: "07",
    title: "Business Intelligence",
    icon: ChartSpline,
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=90",
    description:
      "We convert raw data into actionable dashboards and reports with clear visual analytics, automated alerts and detailed performance views.",
    outcome:
      "Better business visibility and faster management decisions.",
    detailsHref: "/services/business-intelligence",
    buyHref: "/contact-us?service=business-intelligence",
    detailsLabel: "Get service info",
  },
  {
    number: "08",
    title: "Generative AI",
    icon: Sparkles,
    image:
      "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=1200&q=90",
    description:
      "We use modern generative AI and large language models to automate content, generate code and personalize customer communication.",
    outcome:
      "Reduced routine content work, faster responses and more relevant results.",
    detailsHref: "/services/generative-ai",
    buyHref: "/contact-us?service=generative-ai",
    detailsLabel: "Get service info",
  },
];

export default function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-white px-5 py-20 text-[#111111] sm:px-6 sm:py-24 lg:px-12 lg:py-32"
    >
      {/* Background decoration */}

      <div className="pointer-events-none absolute -right-48 top-10 h-[440px] w-[440px] rounded-full bg-[#ff5b35]/[0.035] blur-[140px]" />

      <div className="pointer-events-none absolute -bottom-52 -left-48 h-[440px] w-[440px] rounded-full bg-black/[0.025] blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px]">
        {/* Section header */}

        <div className="grid gap-9 border-b border-black/[0.08] pb-12 lg:grid-cols-[1fr_0.58fr] lg:items-end">
          <div>
            <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black/45 sm:text-[12px]">
              <span className="h-2 w-2 rounded-full bg-[#ff5b35]" />

              Result-driven AI services
            </div>

            <h2 className="max-w-[940px] text-[40px] font-medium leading-[1.03] tracking-[-0.055em] sm:text-[54px] lg:text-[66px]">
              Reinvent your operations with

              <span className="block text-black/30">
                intelligent AI solutions.
              </span>
            </h2>
          </div>

          <div className="lg:pb-1">
            <p className="max-w-[540px] text-[15px] leading-7 text-black/50 sm:text-[16px]">
              We deliver AI services designed to automate manual work, predict
              future trends and scale your business. Every solution turns
              complex technology into measurable business value.
            </p>

            <a
              href="/services"
              className="group mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-[#111111] transition-colors duration-300 hover:text-[#ff5b35]"
            >
              View all services

              <ArrowRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>
        </div>

        {/* Services grid */}

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="relative min-h-[520px] overflow-hidden rounded-[30px] bg-[#111111] text-white shadow-[0_20px_60px_rgba(17,17,17,0.14)] sm:min-h-[500px]"
              >
                {/* Visible image panel */}

                <div className="absolute inset-x-0 top-0 h-[220px] overflow-hidden sm:inset-y-0 sm:left-auto sm:right-0 sm:h-full sm:w-[48%]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-80"
                  />

                  {/* Mobile bottom fade */}

                  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#111111] sm:hidden" />

                  {/* Desktop left fade */}

                  <div className="absolute inset-0 hidden bg-gradient-to-r from-[#111111] via-[#111111]/55 to-transparent sm:block" />

                  <div className="absolute inset-0 bg-[#ff5b35]/[0.08] mix-blend-overlay" />
                </div>

                {/* Background glows */}

                <div className="pointer-events-none absolute -left-24 -top-24 h-[250px] w-[250px] rounded-full bg-[#ff5b35]/10 blur-[100px]" />

                <div className="pointer-events-none absolute bottom-0 right-0 h-[220px] w-[220px] rounded-full bg-white/[0.035] blur-[90px]" />

                {/* Card content */}

                <div className="relative z-10 flex min-h-[520px] flex-col px-6 pb-7 pt-[195px] sm:min-h-[500px] sm:w-[64%] sm:px-8 sm:py-8 lg:px-9 lg:py-9">
                  {/* Top row */}

                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="text-[11px] font-semibold tracking-[0.15em] text-white/35">
                        {service.number}
                      </span>

                      <span className="h-1.5 w-1.5 rounded-full bg-[#ff5b35]" />
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/[0.07] text-white backdrop-blur-md">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>
                  </div>

                  {/* Heading and description */}

                  <div className="mt-7">
                    <h3 className="max-w-[410px] text-[27px] font-medium leading-[1.1] tracking-[-0.04em] text-white sm:text-[30px]">
                      {service.title}
                    </h3>

                    <p className="mt-5 max-w-[430px] text-[14px] leading-7 text-white/65">
                      {service.description}
                    </p>
                  </div>

                  {/* Outcome */}

                  <div className="mt-6 max-w-[410px] border-l-2 border-[#ff5b35] pl-4">
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/35">
                      Expected outcome
                    </p>

                    <p className="mt-2 text-[12px] leading-6 text-white/75">
                      {service.outcome}
                    </p>
                  </div>

                  {/* Actions */}

                  <div className="mt-auto flex flex-col gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <a
                      href={service.detailsHref}
                      className="group/link inline-flex items-center gap-2 text-[12px] font-semibold text-white/75 transition-colors duration-300 hover:text-white"
                    >
                      {service.detailsLabel}

                      <ArrowUpRight
                        size={14}
                        className="transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                      />
                    </a>

                    <a
                      href={service.buyHref}
                      className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-white px-5 text-[11px] font-semibold text-[#111111] transition-colors duration-300 hover:bg-[#ff5b35] hover:text-white"
                    >
                      Buy our service
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom CTA */}

        <div className="mt-14 flex flex-col gap-6 rounded-[28px] bg-[#f7f7f7] px-7 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-9">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-black/35">
              Not sure which service you need?
            </p>

            <h3 className="mt-3 text-[24px] font-medium tracking-[-0.035em] text-[#111111] sm:text-[30px]">
              Let&apos;s find the right AI solution together.
            </h3>
          </div>

          <a
            href="/book-a-call"
            className="group inline-flex min-h-[50px] w-fit shrink-0 items-center justify-center gap-2 rounded-full bg-[#111111] px-6 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#ff5b35]"
          >
            Discuss your project

            <ArrowUpRight
              size={15}
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  );
}