import {
  ArrowDownRight,
} from "lucide-react";

import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import ContactForm from "../components/ContactForm";

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        bg-[#111111]
        py-24
        text-white
        md:py-32
      "
    >
      <div
        className="
          pointer-events-none
          absolute
          -right-[200px]
          -top-[200px]
          h-[500px]
          w-[500px]
          rounded-full
          bg-[#2563EB]
          opacity-[0.08]
          blur-[120px]
        "
      />

      <Container>
        <div
          className="
            grid
            gap-16
            lg:grid-cols-[.9fr_1.1fr]
            lg:gap-20
          "
        >
          <div>
            <Reveal>
              <SectionLabel light>
                Start a project
              </SectionLabel>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                className="
                  mt-8
                  text-[clamp(4rem,8vw,8rem)]
                  font-black
                  leading-[0.86]
                  tracking-[-0.075em]
                "
              >
                HAVE AN
                <br />
                IDEA?

                <span
                  className="
                    mt-2
                    block
                    text-[#2563EB]
                  "
                >
                  LET'S BUILD IT.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.15}>
              <div
                className="
                  mt-12
                  flex
                  items-start
                  gap-5
                "
              >
                <div
                  className="
                    flex h-12 w-12
                    shrink-0
                    items-center
                    justify-center
                    rounded-full
                    border
                    border-white/10
                    text-[#2563EB]
                  "
                >
                  <ArrowDownRight
                    size={19}
                  />
                </div>

                <p
                  className="
                    max-w-[400px]
                    text-sm
                    leading-7
                    text-white/40
                    md:text-base
                  "
                >
                  Tell us what you're building,
                  improving or exploring. A good
                  project can start with a simple
                  conversation.
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal
            delay={0.12}
            y={45}
          >
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
