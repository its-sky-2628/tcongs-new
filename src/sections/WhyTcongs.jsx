import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import WhyCard from "../components/WhyCard";

import { whyTcongs } from "../data/whyTcongs";

export default function WhyTcongs() {
  return (
    <section
      id="why-tcongs"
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
                Why Tcongs
              </SectionLabel>

              <p
                className="
                  mt-8
                  max-w-[300px]
                  text-sm
                  leading-6
                  text-black/45
                "
              >
                Digital products are better when
                strategy, creativity and engineering
                move in the same direction.
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2
                className="
                  max-w-[950px]
                  text-[clamp(3.4rem,7vw,7.8rem)]
                  font-black
                  leading-[0.88]
                  tracking-[-0.07em]
                "
              >
                BUILT LIKE A
                <br />

                <span className="text-black/20">
                  PRODUCT TEAM.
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
                We approach digital work as a
                complete product challenge — balancing
                business thinking, user experience,
                visual design and development.
              </p>
            </Reveal>

            <div
              className="
                mt-20
                grid
                gap-5
                md:grid-cols-2
              "
            >
              {whyTcongs.map(
                (item, index) => (
                  <WhyCard
                    key={item.number}
                    item={item}
                    index={index}
                  />
                )
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
