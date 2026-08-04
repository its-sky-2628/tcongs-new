import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import HeroVisual from "../components/HeroVisual";
import HeroSystemBadges from "../components/HeroSystemBadges";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        min-h-screen
        overflow-hidden
        bg-[#f3f0e9]
        pt-[110px]
      "
    >
      <Container>
        <div
          className="
            grid
            min-h-[calc(100vh-110px)]
            items-center
            gap-12
            py-12
            lg:grid-cols-[1.08fr_.92fr]
            lg:gap-16
          "
        >
          {/* LEFT */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              <SectionLabel>
                Digital product studio
              </SectionLabel>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="show"
              className="
                hero-title
                mt-7
                font-[800]
                uppercase
                leading-[0.82]
                tracking-[-0.075em]
              "
            >
              <span className="hero-title-line hero-title-build">
                <motion.span
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    show: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.9,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  FROM IDEA
                </motion.span>
              </span>

              <span className="hero-title-line hero-title-digital">
                <motion.span
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    show: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.9,
                        delay: 0.12,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  TO DIGITAL
                </motion.span>
              </span>

              <span className="hero-title-line hero-title-products">
                <motion.span
                  variants={{
                    hidden: { y: "110%", opacity: 0 },
                    show: {
                      y: 0,
                      opacity: 1,
                      transition: {
                        duration: 0.9,
                        delay: 0.24,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  IMPACT<span className="hero-blue-dot">.</span>
                </motion.span>
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
              }}
              className="mt-10"
            >
              <p
                className="
                  max-w-[430px]
                  text-base
                  leading-7
                  text-black/55
                  md:text-lg
                "
              >
                One connected product team for strategy, design and
                engineering. We turn ambitious ideas into polished
                digital experiences built to launch, perform and grow.
              </p>

              {/* CTA BUTTONS */}
              <div
                className="
                  mt-7
                  flex
                  flex-wrap
                  items-center
                  gap-3
                "
              >
                {/* PRIMARY */}
                <a
                  href="#contact"
                  className="
                    group
                    inline-flex
                    h-[52px]
                    items-center
                    justify-center
                    gap-4
                    rounded-full
                    bg-[#315BEF]
                    px-6
                    text-[13px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-white
                    transition-all
                    duration-300
                    hover:-translate-y-[2px]
                    hover:bg-[#2449D8]
                    hover:shadow-[0_12px_30px_rgba(49,91,239,0.25)]
                  "
                >
                  <span className="text-white">
                    Start a project
                  </span>

                  <span
                    className="
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-full
                      bg-white
                      text-[#315BEF]
                      transition-transform
                      duration-300
                      group-hover:rotate-45
                    "
                  >
                    <ArrowUpRight size={15} />
                  </span>
                </a>

                {/* SECONDARY */}
                <a
                  href="#work"
                  className="
                    group
                    inline-flex
                    h-[52px]
                    items-center
                    justify-center
                    gap-4
                    rounded-full
                    border
                    border-black/20
                    bg-transparent
                    px-6
                    text-[13px]
                    font-black
                    uppercase
                    tracking-[0.08em]
                    text-black
                    transition-all
                    duration-300
                    hover:-translate-y-[2px]
                    hover:border-black
                    hover:bg-black
                    hover:text-white
                  "
                >
                  <span>
                    Explore our work
                  </span>

                  <span
                    className="
                      flex
                      h-8
                      w-8
                      items-center
                      justify-center
                      rounded-full
                      bg-black
                      text-white
                      transition-all
                      duration-300
                      group-hover:bg-white
                      group-hover:text-black
                    "
                  >
                    <ArrowDown size={14} />
                  </span>
                </a>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: 0.8,
                }}
                className="hero-proof-strip"
              >
                <div className="hero-proof-item">
                  <strong>01</strong>
                  <span>
                    Strategy
                    <small>Business-first thinking</small>
                  </span>
                </div>

                <div className="hero-proof-item">
                  <strong>02</strong>
                  <span>
                    Design
                    <small>Product-led experiences</small>
                  </span>
                </div>

                <div className="hero-proof-item">
                  <strong>03</strong>
                  <span>
                    Engineering
                    <small>Built to perform & scale</small>
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* RIGHT */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <div className="hero-product-stage">
              <HeroVisual />
              <HeroSystemBadges />
            </div>
          </motion.div>
        </div>
      </Container>

      <a
        href="#services"
        aria-label="Scroll to services"
        className="
          absolute
          bottom-7
          left-1/2
          hidden
          -translate-x-1/2
          items-center
          gap-2
          text-[11px]
          font-bold
          uppercase
          tracking-[0.14em]
          text-black/35
          xl:flex
        "
      >
        Scroll
        <ArrowDown size={13} />
      </a>
    </section>
  );
}
