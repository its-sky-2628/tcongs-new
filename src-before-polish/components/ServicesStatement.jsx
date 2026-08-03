import { ArrowDownRight } from "lucide-react";

import Container from "./Container";
import Reveal from "./Reveal";

export default function ServicesStatement() {
  return (
    <section
      className="
        overflow-hidden
        bg-[#2563EB]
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
            <div
              className="
                flex h-20 w-20
                items-center
                justify-center
                rounded-full
                bg-[#111111]
                text-[#2563EB]
                md:h-24
                md:w-24
              "
            >
              <ArrowDownRight
                size={30}
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
