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

                <span className="text-black/20">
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
                    max-w-[530px]
                    text-base
                    leading-7
                    text-black/50
                    md:text-lg
                  "
                >
                  A structured process keeps the
                  project moving while leaving room
                  for collaboration, iteration and
                  better decisions.
                </p>

                <span
                  className="
                    rounded-full
                    border
                    border-black/10
                    px-4 py-2
                    text-[9px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-black/40
                  "
                >
                  05 stages
                </span>
              </div>
            </Reveal>
          </div>
        </div>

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
