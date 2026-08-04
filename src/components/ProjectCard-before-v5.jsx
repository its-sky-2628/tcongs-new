import { ArrowUpRight } from "lucide-react";

import Reveal from "./Reveal";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({
  project,
  index,
}) {
  return (
    <article
      className="
        project-interactive-card
        border
        border-black/10
        rounded-[24px]
        px-6
        py-12
        md:px-8
        md:py-16
      "
    >
      <div
        className="
          grid
          gap-10
          lg:grid-cols-[.42fr_1.58fr]
        "
      >
        <Reveal>
          <div
            className="
              flex
              h-full
              flex-col
              justify-between
            "
          >
            <div>
              <span
                className="
                  text-[10px]
                  font-black
                  tracking-[0.15em]
                  text-black/30
                "
              >
                {project.number}
              </span>

              <p
                className="
                  mt-7
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-black/35
                "
              >
                {project.category}
              </p>

              <h3
                className="
                  mt-3
                  text-[clamp(2.4rem,4vw,4.7rem)]
                  font-black
                  leading-[0.9]
                  tracking-[-0.065em]
                "
              >
                {project.title}
              </h3>

              <p
                className="
                  mt-6
                  max-w-[390px]
                  text-[15px]
                  leading-7
                  text-black/55
                "
              >
                {project.description}
              </p>

              {project.outcome && (
                <div className="project-outcome">
                  <span>FOCUS</span>
                  <strong>{project.outcome}</strong>
                </div>
              )}
            </div>

            <div className="mt-10">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="
                      rounded-full
                      border
                      border-black/10
                      px-3 py-1.5
                      text-[9px]
                      font-bold
                      uppercase
                      tracking-[0.1em]
                      text-black/40
                    "
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div
                className="
                  mt-8
                  flex
                  items-center
                  gap-3
                  text-xs
                  font-bold
                  uppercase
                  tracking-[0.1em]
                "
              >
                View project

                <span
                  className="
                    flex h-9 w-9
                    items-center
                    justify-center
                    rounded-full
                    bg-[#111111]
                    text-[#315BEF]
                  "
                >
                  <ArrowUpRight size={15} />
                </span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal
          delay={0.08}
          y={50}
        >
          <ProjectVisual
            theme={project.theme}
            number={project.number}
          />
        </Reveal>
      </div>
    </article>
  );
}
