import { Quote } from "lucide-react";

import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";

import { clientExperience } from "../data/clientExperience";

export default function ClientExperience() {
  return (
    <section
      className="
        bg-[#f3f0e9]
        py-24
        md:py-32
      "
    >
      <Container>
        <div
          className="
            grid
            gap-12
            lg:grid-cols-[.65fr_1.35fr]
          "
        >
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <SectionLabel>
                Working together
              </SectionLabel>

              <Quote
                size={34}
                className="mt-10 text-black/15"
              />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2
                className="
                  max-w-[1000px]
                  text-[clamp(3.4rem,7vw,7.5rem)]
                  font-black
                  leading-[0.88]
                  tracking-[-0.07em]
                "
              >
                GOOD WORK
                <br />

                <span className="text-black/20">
                  STARTS WITH TRUST.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p
                className="
                  ml-auto
                  mt-10
                  max-w-[550px]
                  text-base
                  leading-7
                  text-black/50
                  md:text-lg
                "
              >
                The process matters as much as the
                output. We aim to make collaboration
                focused, transparent and easy to
                understand from beginning to end.
              </p>
            </Reveal>

            <div className="mt-20">
              {clientExperience.map(
                (item, index) => (
                  <Reveal
                    key={item.number}
                    delay={index * 0.06}
                  >
                    <article
                      className="
                        client-experience-card
                        group
                        grid
                        gap-6
                        border
                        border-black/10
                        py-9
                        md:grid-cols-[100px_.7fr_1fr]
                        md:items-start
                      "
                    >
                      <span
                        className="
                          text-[10px]
                          font-black
                          tracking-[0.15em]
                          text-black/30
                        "
                      >
                        {item.number}
                      </span>

                      <h3
                        className="
                          text-3xl
                          font-black
                          tracking-[-0.055em]
                        "
                      >
                        {item.title}
                      </h3>

                      <p
                        className="
                          max-w-[450px]
                          text-sm
                          leading-6
                          text-black/50
                        "
                      >
                        {item.text}
                      </p>
                    </article>
                  </Reveal>
                )
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
