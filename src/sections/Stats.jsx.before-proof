import Container from "../components/Container";
import Reveal from "../components/Reveal";

import { stats } from "../data/stats";

export default function Stats() {
  return (
    <section
      id="about"
      className="
        border-b
        border-black/10
        bg-[#f3f0e9]
      "
    >
      <Container>
        <div
          className="
            grid
            border-x
            border-black/10
            sm:grid-cols-2
            lg:grid-cols-4
          "
        >
          {stats.map((stat, index) => (
            <Reveal
              key={stat.value}
              delay={index * 0.07}
              className={`
                stats-card
                relative
                min-h-[220px]
                p-7
                md:p-9
                ${
                  index !== stats.length - 1
                    ? "lg:border-r lg:border-black/10"
                    : ""
                }
                ${
                  index < 2
                    ? "border-b border-black/10 lg:border-b-0"
                    : ""
                }
              `}
            >
              <span
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.16em]
                  text-black/30
                "
              >
                0{index + 1}
              </span>

              <div className="mt-12">
                <p
                  className="
                    text-[clamp(2.3rem,4vw,4.2rem)]
                    font-black
                    leading-none
                    tracking-[-0.065em]
                  "
                >
                  {stat.value}
                </p>

                <p
                  className="
                    mt-4
                    max-w-[190px]
                    text-sm
                    leading-6
                    text-black/45
                  "
                >
                  {stat.label}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
