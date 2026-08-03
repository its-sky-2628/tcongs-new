import { ArrowUpRight } from "lucide-react";

import Container from "./Container";
import Reveal from "./Reveal";

export default function ProofStatement() {
  return (
    <section
      className="
        bg-[#dedad0]
        py-20
        md:py-28
      "
    >
      <Container>
        <Reveal>
          <div
            className="
              flex
              flex-col
              gap-10
              md:flex-row
              md:items-end
              md:justify-between
            "
          >
            <p
              className="
                max-w-[1100px]
                text-[clamp(3rem,6.5vw,7rem)]
                font-black
                leading-[0.9]
                tracking-[-0.07em]
              "
            >
              SMALL ENOUGH
              <br />
              TO CARE.
              <br />

              <span className="text-black/20">
                BUILT TO DELIVER.
              </span>
            </p>

            <a
              href="#contact"
              aria-label="Start a project"
              className="
                flex h-20 w-20
                shrink-0
                items-center
                justify-center
                rounded-full
                bg-[#111111]
                text-[#2563EB]
                transition-transform
                duration-300
                hover:rotate-45
                md:h-24
                md:w-24
              "
            >
              <ArrowUpRight size={30} />
            </a>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
