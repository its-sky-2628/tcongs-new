import { ArrowDownRight } from "lucide-react";

import Container from "./Container";
import Reveal from "./Reveal";

export default function ServicesStatement() {
  return (
    <section
      className="
        overflow-hidden
        bg-[#315BEF]
        text-[#111111]
      "
    >
      <Container>
        <div
          className="
            grid
            gap-12
            py-16
            md:py-20
            lg:grid-cols-[1fr_auto]
            lg:items-end
          "
        >
          <Reveal>
            <p
              className="
                max-w-[1100px]
                text-[clamp(2.4rem,5.5vw,6.3rem)]
                font-black
                leading-[0.93]
                tracking-[-0.065em]
              "
            >
              ONE TEAM.
              <br />
              STRATEGY TO LAUNCH.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href="#contact"
              aria-label="Start a project with Tcongs"
              className="
                services-statement-cta
                group
                flex h-20 w-20
                items-center
                justify-center
                rounded-full
                bg-[#111111]
                text-[#315BEF]
                md:h-24
                md:w-24
              "
            >
              <ArrowDownRight
                size={30}
                className="services-statement-arrow"
              />

              <span className="services-statement-cta-label">
                LET'S TALK
              </span>
            </a>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
