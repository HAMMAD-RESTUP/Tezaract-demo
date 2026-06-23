import {
  ArrowRight,
  Sparkles,
} from "lucide-react";

export default function AITransformationSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-white px-5 py-20 text-[#111111] sm:px-6 sm:py-24 lg:px-10 lg:py-28 xl:px-12 xl:py-32"
    >
      {/* Background glow */}

      <div className="pointer-events-none absolute -left-52 top-20 h-[430px] w-[430px] rounded-full bg-[#ff5b35]/[0.035] blur-[145px]" />

      <div className="pointer-events-none absolute -bottom-56 right-0 h-[430px] w-[430px] rounded-full bg-black/[0.02] blur-[145px]" />

      <div className="relative mx-auto max-w-[1440px]">
        <div className="grid items-center gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 xl:grid-cols-[0.94fr_1.03fr_0.57fr] xl:gap-10">
          {/* ================================================================ */}
          {/* LEFT POLYGON IMAGE STRUCTURE                                     */}
          {/* ================================================================ */}

          <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
            <div className="relative min-h-[450px] sm:min-h-[570px]">
              {/* Top-left business image */}

              <CollagePiece
                className="left-0 top-0 z-[1] h-[47%] w-[54%]"
                clipPath="polygon(0 0, 72% 0, 100% 38%, 82% 100%, 0 76%)"
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=900&q=90"
                alt="Business professionals discussing an AI project"
                imageClassName="object-[center_35%]"
                overlay="bg-black/[0.08]"
              />

              {/* Top-right AI texture */}

              <CollagePiece
                className="right-[3%] top-0 z-[2] h-[50%] w-[59%]"
                clipPath="polygon(18% 0, 80% 0, 100% 27%, 84% 100%, 0 91%, 7% 32%)"
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=900&q=90"
                alt="Artificial intelligence neural network"
                imageClassName="object-center"
                overlay="bg-gradient-to-br from-[#ff5b35]/10 via-transparent to-black/20"
              />

              {/* Middle-left analytics image */}

              <CollagePiece
                className="left-0 top-[29%] z-[3] h-[44%] w-[61%]"
                clipPath="polygon(0 0, 76% 12%, 100% 100%, 18% 92%, 0 72%)"
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=90"
                alt="Business analytics dashboard"
                imageClassName="object-center"
                overlay="bg-black/[0.04]"
              />

              {/* Center laptop image */}

              <CollagePiece
                className="right-0 top-[42%] z-[4] h-[31%] w-[65%]"
                clipPath="polygon(12% 0, 100% 22%, 83% 100%, 0 86%)"
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=90"
                alt="Laptop displaying technology and business data"
                imageClassName="object-center"
                overlay="bg-black/[0.04]"
              />

              {/* Bottom-left workspace image */}

              <CollagePiece
                className="bottom-[1%] left-[1%] z-[5] h-[34%] w-[58%]"
                clipPath="polygon(0 7%, 100% 0, 82% 100%, 15% 88%, 0 62%)"
                src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=90"
                alt="Modern technology workspace"
                imageClassName="object-center"
                overlay="bg-gradient-to-t from-black/25 to-transparent"
              />

              {/* Bottom-right team image */}

              <CollagePiece
                className="bottom-0 right-[4%] z-[6] h-[35%] w-[61%]"
                clipPath="polygon(10% 0, 100% 5%, 80% 88%, 24% 100%, 0 72%)"
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1000&q=90"
                alt="Technology team planning a digital product"
                imageClassName="object-center"
                overlay="bg-gradient-to-t from-black/35 via-transparent to-transparent"
              />

              {/* Bottom label */}

              <div className="absolute bottom-[8%] left-[8%] z-20 hidden items-center gap-3 text-white sm:flex">
                <span className="h-2 w-2 rounded-full bg-[#ff5b35]" />

                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-white/80">
                  AI transformation
                </span>
              </div>
            </div>
          </div>

          {/* ================================================================ */}
          {/* CENTER CONTENT                                                   */}
          {/* ================================================================ */}

          <div className="relative z-10 mx-auto w-full max-w-[720px] lg:mx-0">
            {/* Eyebrow */}

            <div className="mb-6 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-black/45 sm:text-[12px]">
              <span className="h-2 w-2 rounded-full bg-[#ff5b35]" />

              Who we are
            </div>

            {/* Heading */}

            <h2 className="max-w-[760px] text-[40px] font-medium leading-[1.04] tracking-[-0.055em] text-[#111111] sm:text-[52px] lg:text-[58px] xl:text-[54px] 2xl:text-[60px]">
              <span className="text-[#ff5b35]">
                Leading the way in
              </span>{" "}

              AI-powered transformation.
            </h2>

            {/* Intro */}

            <p className="mt-7 max-w-[650px] text-[18px] font-medium leading-8 tracking-[-0.025em] text-[#242424] sm:text-[20px]">
              We don&apos;t just follow trends; we build practical AI systems
              that create measurable business impact.
            </p>

            {/* Content */}

            <div className="mt-7 max-w-[680px] space-y-5 text-[14px] leading-7 text-black/52 sm:text-[15px]">
              <p>
                Tezeract is powered by a dedicated team of AI engineers, data
                scientists and solution architects who transform complex
                business challenges into reliable, production-ready digital
                products.
              </p>

              <p>
                We focus on one metric: your return on investment. By
                automating manual workflows and deploying intelligent
                predictive systems, we help businesses reduce operational
                overhead, improve decision-making and build sustainable
                long-term growth.
              </p>
            </div>

            {/* CTA */}

            <a
              href="/contact-us"
              className="group mt-9 inline-flex min-h-[50px] items-center justify-center gap-3 rounded-full bg-[#111111] px-7 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#ff5b35]"
            >
              Hire our AI developers

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
          </div>

          {/* ================================================================ */}
          {/* RIGHT GEOMETRIC IMAGE STRUCTURE                                  */}
          {/* ================================================================ */}

          <div className="relative mx-auto hidden w-full max-w-[310px] xl:block">
            <div className="relative min-h-[470px]">
              {/* Back-left dark shape */}

              <CollagePiece
                className="left-0 top-[100px] z-[1] h-[300px] w-[155px]"
                clipPath="polygon(0 10%, 100% 0, 100% 89%, 0 100%)"
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=700&q=90"
                alt="Artificial intelligence abstract background"
                imageClassName="object-left"
                innerInset="3px"
                overlay="bg-black/15"
              />

              {/* Back-right dark shape */}

              <CollagePiece
                className="right-0 top-[30px] z-[2] h-[380px] w-[190px]"
                clipPath="polygon(0 0, 100% 18%, 100% 82%, 0 100%)"
                src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&w=700&q=90"
                alt="AI network visualization"
                imageClassName="object-right"
                innerInset="3px"
                overlay="bg-gradient-to-b from-[#ff5b35]/10 via-transparent to-black/25"
              />

              {/* Front professional vertical shape */}

              <div
                className="absolute left-[42px] top-[75px] z-10 h-[325px] w-[185px] bg-white shadow-[0_24px_65px_rgba(17,17,17,0.18)]"
                style={{
                  clipPath:
                    "polygon(50% 0, 78% 6%, 94% 22%, 100% 50%, 94% 78%, 78% 94%, 50% 100%, 22% 94%, 6% 78%, 0 50%, 6% 22%, 22% 6%)",
                }}
              >
                <div
                  className="absolute inset-[7px] overflow-hidden"
                  style={{
                    clipPath:
                      "polygon(50% 0, 78% 6%, 94% 22%, 100% 50%, 94% 78%, 78% 94%, 50% 100%, 22% 94%, 6% 78%, 0 50%, 6% 22%, 22% 6%)",
                  }}
                >
                  <img
                    src="https://images.unsplash.com/photo-1516321165247-4aa89a48be28?auto=format&fit=crop&w=800&q=90"
                    alt="Professional working on an AI solution"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
                </div>
              </div>

              {/* Floating icon */}

              <div className="absolute bottom-5 right-5 z-20 flex h-14 w-14 items-center justify-center rounded-full bg-[#ff5b35] text-white shadow-[0_16px_35px_rgba(255,91,53,0.28)]">
                <Sparkles size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================================== */
/* Reusable polygon image piece                                               */
/* ========================================================================== */

function CollagePiece({
  className,
  clipPath,
  src,
  alt,
  imageClassName = "",
  overlay = "",
  innerInset = "4px",
}) {
  return (
    <div
      className={`absolute bg-white ${className}`}
      style={{
        clipPath,
      }}
    >
      <div
        className="absolute overflow-hidden"
        style={{
          inset: innerInset,
          clipPath,
        }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          className={`h-full w-full object-cover ${imageClassName}`}
        />

        {overlay ? (
          <div className={`absolute inset-0 ${overlay}`} />
        ) : null}
      </div>
    </div>
  );
}