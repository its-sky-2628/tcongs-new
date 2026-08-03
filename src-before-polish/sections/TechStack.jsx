import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import TechItem from "../components/TechItem";

import { techStack } from "../data/techStack";

export default function TechStack() {
  return (
    <section
      id="technology"
      className="
        bg-[#111111]
        py-24
        text-white
        md:py-32
      "
    >
      <Container>
        <div
          className="
            grid
            gap-12
            border-b
            border-white/10
            pb-16
            lg:grid-cols-[.65fr_1.35fr]
          "
        >
          <Reveal>
            <SectionLabel light>
              Technology
            </SectionLabel>
          </Reveal>

          <div>
            <Reveal>
              <h2
                className="
                  text-[clamp(3.5rem,7.5vw,8rem)]
                  font-black
                  leading-[0.87]
                  tracking-[-0.075em]
                "
              >
                TOOLS CHANGE.
                <br />

                <span className="text-white/20">
                  THINKING MATTERS.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p
                className="
                  mt-10
                  max-w-[560px]
                  text-base
                  leading-7
                  text-white/45
                  md:text-lg
                "
              >
                We work across modern design and
                development technologies, choosing
                tools around the product instead of
                forcing every project into the same
                stack.
              </p>
            </Reveal>
          </div>
        </div>

        <div
          className="
            mt-16
            grid
            gap-px
            bg-white/10
            sm:grid-cols-2
            lg:grid-cols-3
            xl:grid-cols-4
          "
        >
          {techStack.map((item, index) => (
            <TechItem
              key={item.name}
              item={item}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
