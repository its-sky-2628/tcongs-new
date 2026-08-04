import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import ProcessStep from "../components/ProcessStep";

import { processSteps } from "../data/process";

export default function Process() {
  return (
    <section
      id="process"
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
            pb-20
            lg:grid-cols-[.65fr_1.35fr]
          "
        >
          <Reveal>
            <SectionLabel>
              How we work
            </SectionLabel>
          </Reveal>

          <div>
            <Reveal>
              <h2
                className="
                  max-w-[1000px]
                  text-[clamp(3.6rem,7.5vw,8rem)]
                  font-black
                  leading-[0.87]
                  tracking-[-0.075em]
                "
              >
                CLEAR FROM
                <br />

                <span className="text-black/16">
                  START TO SHIP.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.1}>
              <div
                className="
                  mt-10
                  flex
                  flex-col
                  gap-6
                  md:flex-row
                  md:items-start
                  md:justify-between
                "
              >
                <p
                  className="
                    process-intro-copy
                    max-w-[530px]
                    text-base
                    leading-7
                    text-black/50
                    md:text-lg
                  "
                >
                  One connected delivery journey — from understanding
                  the problem to launching, learning and improving
                  the product after it reaches real users.
                </p>

                <span
                  className="
                    process-growth-pill
                    rounded-full
                    border
                    px-4 py-2
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-black/40
                  "
                >
                  From idea → launch
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12}>
          <div className="process-journey">
            <div className="process-journey-top">
              <span>PRODUCT JOURNEY</span>
              <span>01 → 05</span>
            </div>

            <div className="process-journey-track">
              <span />
            </div>

            <div className="process-journey-labels">
              <span>Discover</span>
              <span>Design</span>
              <span>Develop</span>
              <span>Test</span>
              <span>Launch</span>
            </div>
          </div>
        </Reveal>

        <div>
          {processSteps.map(
            (step, index) => (
              <ProcessStep
                key={step.number}
                step={step}
                index={index}
                total={processSteps.length}
              />
            )
          )}
        </div>
      </Container>
    </section>
  );
}
