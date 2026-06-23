"use client";

import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  Sparkles,
  X,
} from "lucide-react";

/* -------------------------------------------------------------------------- */
/*                               Services Links                               */
/* -------------------------------------------------------------------------- */

const serviceColumns = [
  {
    title: "AI & ML",
    links: [
      {
        name: "AI Development",
        href: "/services/ai-development",
      },
      {
        name: "Generative AI",
        href: "/services/generative-ai",
      },
      {
        name: "Agentic AI",
        href: "/services/agentic-ai",
      },
      {
        name: "Computer Vision",
        href: "/services/computer-vision",
      },
      {
        name: "Natural Language Processing",
        href: "/services/natural-language-processing",
      },
      {
        name: "Enterprise AI Solutions",
        href: "/services/enterprise-ai-solutions",
      },
      {
        name: "Multimodal AI Development",
        href: "/services/multimodal-ai-development",
      },
      {
        name: "Enterprise AI Development",
        href: "/services/enterprise-ai-development",
      },
      {
        name: "AI & ML Landing Page",
        href: "/services/ai-ml",
      },
    ],
  },
  {
    title: "Software Development",
    links: [
      {
        name: "Software Development",
        href: "/services/software-development",
      },
      {
        name: "Mobile App Development",
        href: "/services/mobile-app-development",
      },
      {
        name: "Custom Software Development",
        href: "/services/custom-software-development",
      },
      {
        name: "Web App Development",
        href: "/services/web-app-development",
      },
      {
        name: "SaaS Solutions",
        href: "/services/saas-solutions",
      },
      {
        name: "AIaaS Solutions",
        href: "/services/aiaas-solutions",
      },
    ],
  },
  {
    title: "Intelligent Systems",
    links: [
      {
        name: "Intelligent Systems",
        href: "/services/intelligent-systems",
      },
      {
        name: "Business Intelligence",
        href: "/services/business-intelligence",
      },
      {
        name: "Process Automation",
        href: "/services/process-automation",
      },
      {
        name: "Chatbot Development",
        href: "/services/chatbot-development",
      },
      {
        name: "Conversational AI",
        href: "/services/conversational-ai",
      },
      {
        name: "Bot Automation",
        href: "/services/bot-automation",
      },
      {
        name: "Recommendation Systems",
        href: "/services/recommendation-systems",
      },
      {
        name: "RAG as a Service",
        href: "/services/rag-as-a-service",
      },
      {
        name: "Enterprise LLM Infrastructure",
        href: "/services/enterprise-llm-infrastructure",
      },
    ],
  },
  {
    title: "Data Services",
    links: [
      {
        name: "Data Services",
        href: "/services/data-services",
      },
      {
        name: "Data Science & Analytics",
        href: "/services/data-science-and-analytics",
      },
      {
        name: "Machine Learning",
        href: "/services/machine-learning",
      },
      {
        name: "Web Scraping",
        href: "/services/web-scraping",
      },
      {
        name: "Data Extraction",
        href: "/services/data-extraction",
      },
      {
        name: "Audio Analysis",
        href: "/services/audio-analysis",
      },
      {
        name: "Deep Learning",
        href: "/services/deep-learning",
      },
      {
        name: "Predictive Analytics",
        href: "/services/predictive-analytics",
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                              Industries Links                              */
/* -------------------------------------------------------------------------- */

const industryColumns = [
  {
    title: "Consumer",
    links: [
      {
        name: "Industries Landing Page",
        href: "/industries",
      },
      {
        name: "Fashion",
        href: "/industries/fashion",
      },
      {
        name: "Sports",
        href: "/industries/sports",
      },
      {
        name: "Education",
        href: "/industries/education",
      },
      {
        name: "Healthcare",
        href: "/industries/healthcare",
      },
    ],
  },
  {
    title: "Business",
    links: [
      {
        name: "Marketing",
        href: "/industries/marketing",
      },
      {
        name: "Real Estate",
        href: "/industries/real-estate",
      },
      {
        name: "Retail",
        href: "/industries/retail",
      },
      {
        name: "Finance",
        href: "/industries/finance",
      },
    ],
  },
  {
    title: "Operations",
    links: [
      {
        name: "Transportation",
        href: "/industries/transportation",
      },
      {
        name: "Supply Chain",
        href: "/industries/supply-chain",
      },
      {
        name: "Insurance",
        href: "/industries/insurance",
      },
      {
        name: "Legal Business",
        href: "/industries/legal-business",
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                                Company Links                               */
/* -------------------------------------------------------------------------- */

const companyColumns = [
  {
    title: "Company",
    links: [
      {
        name: "Company Landing Page",
        href: "/company",
      },
      {
        name: "Teams",
        href: "/company/teams",
      },
      {
        name: "About Us",
        href: "/company/about-us",
      },
      {
        name: "Contact Us",
        href: "/contact-us",
      },
    ],
  },
  {
    title: "Resources",
    links: [
      {
        name: "Tech",
        href: "/company/tech",
      },
      {
        name: "Awards & Recognitions",
        href: "/company/awards-and-recognitions",
      },
      {
        name: "FAQs",
        href: "/company/faqs",
      },
      {
        name: "Ebooks",
        href: "/company/ebooks",
      },
    ],
  },
  {
    title: "Partnerships",
    links: [
      {
        name: "Partnership Models",
        href: "/company/partnership-models",
      },
      {
        name: "Enterprise Technology Partner",
        href: "/company/enterprise-technology-partner",
      },
      {
        name: "AI-native Technology Partner",
        href: "/company/ai-native-technology-partner",
      },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*                              Main Navigation                               */
/* -------------------------------------------------------------------------- */

const navigationLinks = [
  {
    name: "Home",
    href: "/",
  },
  {
    name: "Services",
    href: "/services",
    menu: "services",
  },
  {
    name: "Industries",
    href: "/industries",
    menu: "industries",
  },
  {
    name: "Portfolio",
    href: "/portfolio",
  },
  {
    name: "Blogs",
    href: "/blogs",
  },
  {
    name: "Company",
    href: "/company",
    menu: "company",
  },
];

/* -------------------------------------------------------------------------- */
/*                                   Navbar                                   */
/* -------------------------------------------------------------------------- */

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(null);

  /*
    Navbar sirf scroll par white hoga.
    Desktop dropdown open hone par navbar transparent hi rahega.
  */
  const isLightHeader = isScrolled;

  const closeDrawer = () => {
    setIsDrawerOpen(false);
    setMobileMenu(null);
  };

  const toggleMobileMenu = (menuName) => {
    setMobileMenu((currentMenu) =>
      currentMenu === menuName ? null : menuName
    );
  };

  /* ------------------------------------------------------------------------ */
  /*                              Scroll Behavior                             */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 20;

      setIsScrolled(scrolled);

      if (scrolled) {
        setActiveMenu(null);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  /* ------------------------------------------------------------------------ */
  /*                            Mobile Body Scroll                            */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    document.body.style.overflow = isDrawerOpen
      ? "hidden"
      : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isDrawerOpen]);

  /* ------------------------------------------------------------------------ */
  /*                                Escape Key                                */
  /* ------------------------------------------------------------------------ */

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveMenu(null);
        closeDrawer();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <>
      {/* -------------------------------------------------------------------- */}
      {/* Navbar                                                               */}
      {/* -------------------------------------------------------------------- */}

      <header
        onMouseLeave={() => setActiveMenu(null)}
        className={`fixed left-0 top-0 z-[100] w-full transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-[0_8px_30px_rgba(17,17,17,0.07)]"
            : "bg-transparent"
        }`}
      >
        <nav className="mx-auto flex h-[80px] max-w-[1440px] items-center justify-between px-5 sm:px-6 lg:px-12">
          {/* Logo */}

          <a
            href="/"
            className="group flex shrink-0 items-center gap-2 sm:gap-3"
          >
   

            <span
              className={`text-[20px] font-semibold tracking-[-0.045em] transition-colors duration-300 sm:text-[23px] ${
                isLightHeader
                  ? "text-[#111111]"
                  : "text-white"
              }`}
            >
              Tezeract
              <span className="text-[#ff5b35]">.</span>
            </span>
          </a>

          {/* ---------------------------------------------------------------- */}
          {/* Desktop Navigation                                               */}
          {/* ---------------------------------------------------------------- */}

          <div className="hidden h-full items-center lg:flex">
            {navigationLinks.map((link) => {
              if (!link.menu) {
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onMouseEnter={() => setActiveMenu(null)}
                    className={`flex h-full items-center px-4 text-[15px] font-medium transition-colors duration-200 ${
                      isLightHeader
                        ? "text-[#414145] hover:text-[#ff5b35]"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {link.name}
                  </a>
                );
              }

              return (
                <div
                  key={link.name}
                  className="flex h-full items-center"
                  onMouseEnter={() => setActiveMenu(link.menu)}
                >
                  <a
                    href={link.href}
                    onFocus={() => setActiveMenu(link.menu)}
                    className={`flex h-full items-center gap-1.5 px-4 text-[15px] font-medium transition-colors duration-200 ${
                      activeMenu === link.menu
                        ? isLightHeader
                          ? "text-[#ff5b35]"
                          : "text-white"
                        : isLightHeader
                          ? "text-[#414145] hover:text-[#ff5b35]"
                          : "text-white/75 hover:text-white"
                    }`}
                  >
                    {link.name}

                    <ChevronDown
                      size={14}
                      strokeWidth={2.2}
                      className={`transition-transform duration-300 ${
                        activeMenu === link.menu
                          ? "rotate-180"
                          : ""
                      }`}
                    />
                  </a>

                  {link.menu === "services" && (
                    <MegaMenu
                      isOpen={activeMenu === "services"}
                      columns={serviceColumns}
                      gridClass="grid-cols-4"
                    />
                  )}

                  {link.menu === "industries" && (
                    <MegaMenu
                      isOpen={activeMenu === "industries"}
                      columns={industryColumns}
                      gridClass="grid-cols-3"
                    />
                  )}

                  {link.menu === "company" && (
                    <MegaMenu
                      isOpen={activeMenu === "company"}
                      columns={companyColumns}
                      gridClass="grid-cols-3"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Desktop Buttons                                                  */}
          {/* ---------------------------------------------------------------- */}

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href="/contact-us"
              className={`flex min-h-[44px] items-center justify-center rounded-full border px-6 text-[13px] font-semibold transition-all duration-300 ${
                isLightHeader
                  ? "border-black/15 bg-white text-[#333333] hover:border-black/30 hover:bg-[#fafafa]"
                  : "border-white/25 bg-white/[0.05] text-white hover:bg-white/10"
              }`}
            >
              Contact us
            </a>

            <a
              href="/book-a-call"
              className="group flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-[#ff5b35] px-6 text-[13px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ed4e2b]"
            >
              Book a call

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>

          {/* ---------------------------------------------------------------- */}
          {/* Mobile Book Button + Menu Toggle                                  */}
          {/* ---------------------------------------------------------------- */}

          <div className="flex items-center gap-2 sm:gap-3 lg:hidden">
            <a
              href="/book-a-call"
              className="group flex min-h-[45px] items-center justify-center gap-1.5 rounded-full bg-[#ff5b35] px-3.5 text-[11px] font-semibold text-white transition-all duration-300 hover:bg-[#ed4e2b] sm:min-h-[42px] sm:px-5 sm:text-[13px]"
            >
              Book a call

              <ArrowUpRight
                size={14}
                className="hidden transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 sm:block"
              />
            </a>

            <button
              type="button"
              aria-label="Open navigation menu"
              aria-expanded={isDrawerOpen}
              onClick={() => setIsDrawerOpen(true)}
              className={`flex h-10 w-10 items-center justify-center border-0 bg-transparent p-0 transition-colors duration-300 ${
                isLightHeader
                  ? "text-[#111111] hover:text-[#ff5b35]"
                  : "text-white hover:text-[#ff5b35]"
              }`}
            >
              <Menu size={27} strokeWidth={2} />
            </button>
          </div>
        </nav>
      </header>

      {/* -------------------------------------------------------------------- */}
      {/* Desktop Mega Menu Backdrop                                           */}
      {/* -------------------------------------------------------------------- */}

      <div
        onMouseEnter={() => setActiveMenu(null)}
        className={`fixed inset-x-0 bottom-0 top-[80px] z-[90] bg-black/20 transition-opacity duration-300 max-lg:hidden ${
          activeMenu
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* -------------------------------------------------------------------- */}
      {/* Mobile Backdrop                                                      */}
      {/* -------------------------------------------------------------------- */}

      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={closeDrawer}
        className={`fixed inset-0 z-[110] bg-black/50 transition-all duration-500 lg:hidden ${
          isDrawerOpen
            ? "visible opacity-100"
            : "invisible pointer-events-none opacity-0"
        }`}
      />

      {/* -------------------------------------------------------------------- */}
      {/* Mobile Left Drawer                                                   */}
      {/* -------------------------------------------------------------------- */}

      <aside
        className={`fixed bottom-0 left-0 top-0 z-[120] w-[270px] max-w-[86vw] overflow-y-auto border-t-2 border-[#373737] bg-white shadow-[24px_0_70px_rgba(0,0,0,0.18)] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          isDrawerOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        {/* Close Button */}

        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeDrawer}
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center border-0 bg-transparent p-0 text-black/40 transition-colors duration-200 hover:text-[#ff5b35]"
        >
          <X size={21} strokeWidth={1.8} />
        </button>

        {/* Drawer Navigation */}

        <nav
          className={`px-[17px] pb-10 pt-[49px] transition-all duration-500 ${
            isDrawerOpen
              ? "translate-x-0 opacity-100 delay-100"
              : "-translate-x-4 opacity-0"
          }`}
        >
          <div className="space-y-[3px]">
            <DrawerAccordion
              title="Services"
              menuName="services"
              activeMenu={mobileMenu}
              toggleMenu={toggleMobileMenu}
            >
              {serviceColumns.map((column) => (
                <MobileColumn
                  key={column.title}
                  column={column}
                  closeDrawer={closeDrawer}
                />
              ))}
            </DrawerAccordion>

            <DrawerAccordion
              title="Industries"
              menuName="industries"
              activeMenu={mobileMenu}
              toggleMenu={toggleMobileMenu}
            >
              {industryColumns.map((column) => (
                <MobileColumn
                  key={column.title}
                  column={column}
                  closeDrawer={closeDrawer}
                />
              ))}
            </DrawerAccordion>

            <a
              href="/portfolio"
              onClick={closeDrawer}
              className="flex min-h-[43px] items-center text-[22px] font-semibold tracking-[-0.025em] text-[#3c3c3f] transition-colors duration-200 hover:text-[#ff5b35]"
            >
              Portfolio
            </a>

            <a
              href="/blogs"
              onClick={closeDrawer}
              className="flex min-h-[43px] items-center text-[22px] font-semibold tracking-[-0.025em] text-[#3c3c3f] transition-colors duration-200 hover:text-[#ff5b35]"
            >
              Blogs
            </a>

            <DrawerAccordion
              title="Company"
              menuName="company"
              activeMenu={mobileMenu}
              toggleMenu={toggleMobileMenu}
            >
              {companyColumns.map((column) => (
                <MobileColumn
                  key={column.title}
                  column={column}
                  closeDrawer={closeDrawer}
                />
              ))}
            </DrawerAccordion>
          </div>
        </nav>
      </aside>
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Desktop Mega Menu                             */
/* -------------------------------------------------------------------------- */

function MegaMenu({
  isOpen,
  columns,
  gridClass,
}) {
  return (
    <div
      className={`absolute left-0 top-full z-[105] w-full bg-white shadow-[0_28px_65px_rgba(17,17,17,0.12)] transition-all duration-300 ${
        isOpen
          ? "visible translate-y-0 opacity-100"
          : "invisible pointer-events-none -translate-y-2 opacity-0"
      }`}
    >
      <div
        className={`mx-auto grid max-w-[1240px] px-6 py-10 ${gridClass}`}
      >
        {columns.map((column, index) => (
          <div
            key={column.title}
            className={`px-8 first:pl-0 last:pr-0 ${
              index !== columns.length - 1
                ? "border-r border-black/[0.1]"
                : ""
            }`}
          >
            <h3 className="mb-5 text-[18px] font-semibold tracking-[-0.025em] text-[#29292c]">
              {column.title}
            </h3>

            <div className="space-y-0.5">
              {column.links.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block min-h-[40px] py-[9px] text-[14px] font-normal leading-[22px] text-[#55555b] transition-all duration-200 hover:translate-x-1 hover:text-[#ff5b35]"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Drawer Accordion                              */
/* -------------------------------------------------------------------------- */

function DrawerAccordion({
  title,
  menuName,
  activeMenu,
  toggleMenu,
  children,
}) {
  const isOpen = activeMenu === menuName;

  return (
    <div>
      <button
        type="button"
        onClick={() => toggleMenu(menuName)}
        className="flex min-h-[43px] w-full items-center gap-2 border-0 bg-transparent p-0 text-left text-[22px] font-semibold tracking-[-0.025em] text-[#3c3c3f] transition-colors duration-200 hover:text-[#ff5b35]"
      >
        <span>{title}</span>

        <ChevronDown
          size={15}
          strokeWidth={2.4}
          className={`mt-0.5 transition-transform duration-300 ${
            isOpen
              ? "rotate-180 text-[#ff5b35]"
              : "text-[#3c3c3f]"
          }`}
        />
      </button>

      <div
        className={`grid transition-all duration-300 ease-out ${
          isOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-5 pb-5 pl-1 pt-2">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Mobile Link Group                             */
/* -------------------------------------------------------------------------- */

function MobileColumn({
  column,
  closeDrawer,
}) {
  return (
    <div>
      <h4 className="mb-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-black/45">
        {column.title}
      </h4>

      <div className="border-l border-black/10 pl-3">
        {column.links.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={closeDrawer}
            className="block py-[7px] text-[13px] font-medium leading-5 text-[#66666b] transition-colors duration-200 hover:text-[#ff5b35]"
          >
            {link.name}
          </a>
        ))}
      </div>
    </div>
  );
}