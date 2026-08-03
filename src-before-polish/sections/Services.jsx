import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import ServiceCard from "../components/ServiceCard";
import Reveal from "../components/Reveal";

import { services } from "../data/services";

export default function Services() {
  return (
    <section
      id="services"
      className="
        bg-[#111111]
        py-24
        text-white
        md:py-32
      "
    >
      <Container>
        {/* heading */}

        <div
          className="
            grid
            gap-10
            border-b
            border-white/10
            pb-16
            lg:grid-cols-[.7fr_1.3fr]
            lg:items-end
          "
        >
          <Reveal>
            <SectionLabel light>
              What we do
            </SectionLabel>
          </Reveal>

          <Reveal delay={0.08}>
            <h2
              className="
                text-[clamp(3.5rem,7vw,7.5rem)]
                font-[800]
                leading-[0.88]
                tracking-[-0.07em]
              "
            >
              FROM IDEA
              <br />

              <span className="text-white/20">
                TO IMPACT.
              </span>
            </h2>
          </Reveal>
        </div>

        {/* intro */}

        <div
          className="
            grid
            gap-8
            py-12
            lg:grid-cols-2
          "
        >
          <Reveal>
            <p
              className="
                text-xs
                font-bold
                uppercase
                tracking-[0.14em]
                text-white/30
              "
            >
              Capabilities / 06
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <p
              className="
                max-w-xl
                text-base
                leading-7
                text-white/45
                md:text-lg
              "
            >
              Strategy, design and engineering
              brought together to create digital
              products that look sharp, work
              beautifully and support real business
              growth.
            </p>
          </Reveal>
        </div>

        {/* cards */}

        <div
          className="
            grid
            gap-px
            bg-white/10
            md:grid-cols-2
            xl:grid-cols-3
          "
        >
          {services.map((service, index) => (
            <ServiceCard
              key={service.number}
              service={service}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
