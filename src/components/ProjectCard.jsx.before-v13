import { ArrowUpRight } from "lucide-react";

import Reveal from "./Reveal";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({
  project,
  index,
}) {
  return (
    <article className="v5-project-card">

      {/* TOP META */}
      <div className="v5-project-top">
        <div className="v5-project-index">
          <span>{project.number}</span>
          <i />
          <span>CASE STUDY</span>
        </div>

        <div className="v5-project-year">
          <span className="v5-live-dot" />
          {project.year}
        </div>
      </div>

      <div className="v5-project-grid">

        {/* LEFT CONTENT */}
        <Reveal>
          <div className="v5-project-content">

            <div>
              <p className="v5-project-category">
                {project.category}
              </p>

              <h3 className="v5-project-title">
                {project.title}
              </h3>

              <p className="v5-project-description">
                {project.description}
              </p>

              {project.outcome && (
                <div className="v5-project-outcome">
                  <span>PROJECT FOCUS</span>

                  <strong>
                    {project.outcome}
                  </strong>
                </div>
              )}
            </div>

            <div className="v5-project-bottom">

              <div className="v5-project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>
                    {tag}
                  </span>
                ))}
              </div>

              <a
                href="#contact"
                className="v5-view-project"
              >
                <span>VIEW PROJECT</span>

                <i>
                  <ArrowUpRight size={17} />
                </i>
              </a>

            </div>

          </div>
        </Reveal>


        {/* RIGHT VISUAL */}
        <Reveal
          delay={0.08}
          y={50}
        >
          <div className="v5-project-visual">

            <div className="v5-visual-toolbar">
              <div className="v5-browser-dots">
                <span />
                <span />
                <span />
              </div>

              <span>
                TCONGS / {project.number}
              </span>
            </div>

            <div className="v5-visual-inner">
              <ProjectVisual
                theme={project.theme}
                number={project.number}
              />
            </div>

            <div className="v5-visual-overlay">
              <span>
                {project.category}
              </span>

              <ArrowUpRight size={18} />
            </div>

          </div>
        </Reveal>

      </div>

      <div className="v5-project-accent" />

    </article>
  );
}
