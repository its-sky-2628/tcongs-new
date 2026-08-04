import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import ProjectCard from "../components/ProjectCard";

import { projects } from "../data/projects";

export default function SelectedWork() {
  return (
    <section
      id="work"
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
              Selected work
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
                WORK THAT
                <br />

                <span className="text-black/20">
                  WORKS.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div
                className="
                  mt-10
                  flex
                  flex-col
                  gap-6
                  md:flex-row
                  md:items-end
                  md:justify-between
                "
              >
                <p
                  className="
                    max-w-[520px]
                    text-base
                    leading-7
                    text-black/50
                    md:text-lg
                  "
                >
                  Not just interfaces that look polished. We shape
                  digital experiences around clarity, usability,
                  performance and the business outcome behind them.
                </p>

                <span
                  className="
                    text-[10px]
                    font-bold
                    uppercase
                    tracking-[0.14em]
                    text-black/30
                  "
                >
                  Selected / 03
                </span>
              </div>
            </Reveal>
          </div>
        </div>

        <div>
          {projects.map(
            (project, index) => (
              <ProjectCard
                key={project.number}
                project={project}
                index={index}
              />
            )
          )}
        </div>
      </Container>
    </section>
  );
}
