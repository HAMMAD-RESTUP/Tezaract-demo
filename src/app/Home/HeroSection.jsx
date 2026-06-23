"use client";

import {
    ArrowRight,
    ArrowUpRight,
    Bot,
    Code2,
    Database,
    Play,
    Sparkles,
} from "lucide-react";

const capabilities = [
    {
        icon: Bot,
        number: "01",
        title: "AI Development",
        description: "Intelligent products built around your business.",
        href: "/services/ai-development",
    },
    {
        icon: Code2,
        number: "02",
        title: "Custom Software",
        description: "Scalable software designed for real operations.",
        href: "/services/custom-software-development",
    },
    {
        icon: Database,
        number: "03",
        title: "Data Solutions",
        description: "Turn complex data into useful decisions.",
        href: "/services/data-services",
    },
];

const processSteps = [
    {
        number: "01",
        title: "Discover",
        description: "We understand the problem, users and business goals.",
    },
    {
        number: "02",
        title: "Build",
        description: "We design and develop the right intelligent solution.",
    },
    {
        number: "03",
        title: "Scale",
        description: "We improve performance and prepare the product for growth.",
    },
];

export default function HeroSection() {
    return (
        <section
            id="home"
            className="relative min-h-screen overflow-hidden bg-[#111111] text-white"
        >
            {/* Background */}

            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -right-40 top-[-100px] h-[520px] w-[520px] rounded-full bg-[#ff5b35]/15 blur-[150px]" />

                <div className="absolute -bottom-48 -left-32 h-[430px] w-[430px] rounded-full bg-[#b8ff5a]/[0.06] blur-[150px]" />

                <div
                    className="absolute inset-0 opacity-[0.025]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.65) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.65) 1px, transparent 1px)",
                        backgroundSize: "72px 72px",
                    }}
                />
            </div>

            {/* Main Content */}

            <div className="relative mx-auto grid min-h-screen max-w-[1440px] items-center gap-16 px-6 pb-20 pt-32 lg:grid-cols-[1.08fr_0.92fr] lg:px-12 lg:pb-24 lg:pt-36">
                {/* Left Side */}

                <div className="max-w-[760px]">
                    <div className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/45">
                        <span className="h-2 w-2 rounded-full bg-[#b8ff5a]" />
                        Actually Works
                    </div>

                    <h1 className="text-[52px] font-medium leading-[0.96] tracking-[-0.06em] text-white sm:text-[68px] lg:text-[86px]">
                        Intelligent products

                        <span className="block text-white/30">
                            built for real growth.
                        </span>
                    </h1>

                    <p className="mt-8 max-w-[620px] text-[16px] leading-8 text-white/50 sm:text-[17px]">
                        We design and develop AI products, custom software and automated
                        systems that help ambitious businesses work smarter, move faster
                        and create lasting value.
                    </p>

                    {/* Buttons */}

                    <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
                        <a
                            href="/book-a-call"
                            className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full bg-[#ff5b35] px-7 text-[14px] font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff704f]"
                        >
                            Start your project

                            <ArrowUpRight
                                size={16}
                                className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                            />
                        </a>

                        <a
                            href="/portfolio"
                            className="group inline-flex min-h-[52px] items-center justify-center gap-3 rounded-full border border-white/15 bg-white/[0.04] px-7 text-[14px] font-medium text-white transition-all duration-300 hover:border-white/30 hover:bg-white/[0.08]"
                        >
                            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/10">
                                <Play
                                    size={11}
                                    fill="currentColor"
                                />
                            </span>

                            Explore our work
                        </a>
                    </div>

                    {/* Small Information */}

                    <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[12px] text-white/35">
                        <span>AI strategy</span>
                        <span className="text-[#ff5b35]">•</span>
                        <span>Product design</span>
                        <span className="text-[#ff5b35]">•</span>
                        <span>End-to-end development</span>
                    </div>
                </div>

                {/* Right Side */}

                <div className="relative mx-auto w-full max-w-[570px] lg:ml-auto">
                    {/* Large Background Text */}

                    <div className="pointer-events-none absolute -right-4 -top-20 select-none text-[170px] font-semibold leading-none tracking-[-0.09em] text-white/[0.025] sm:text-[220px]">
                    AI Driven
                    </div>
                </div>
            </div>
        </section>
    );
}