import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";

import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import ArrowButton from "../components/ArrowButton";
import HeroVisual from "../components/HeroVisual";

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
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
              }}
            >
              <SectionLabel>
                Digital product studio
              </SectionLabel>
            </motion.div>

            <motion.h1
              initial={{
                opacity: 0,
                y: 50,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.9,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="
                mt-7
                text-[clamp(4rem,8vw,8.8rem)]
                font-[800]
                leading-[0.86]
                tracking-[-0.075em]
              "
            >
              WE BUILD
              <br />

              <span className="text-black/25">
                DIGITAL
              </span>

              <br />

              PRODUCTS.
            </motion.h1>

            <motion.div
              initial={{
                opacity: 0,
                y: 25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
                delay: 0.3,
              }}
              className="
                mt-10
                flex
                flex-col
                gap-8
                md:flex-row
                md:items-end
                md:justify-between
                lg:max-w-[760px]
              "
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
                We design and develop websites,
                applications and digital experiences
                that turn ambitious ideas into
                scalable products.
              </p>

              <ArrowButton href="#contact">
                Start a project
              </ArrowButton>
            </motion.div>
          </div>

          {/* RIGHT */}

          <motion.div
            initial={{
              opacity: 0,
              x: 50,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              duration: 1,
              delay: 0.2,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <HeroVisual />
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
          text-[10px]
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
