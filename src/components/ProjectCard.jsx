import { ArrowUpRight } from "lucide-react";

import Reveal from "./Reveal";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({
  project,
  index,
}) {
  return (
    <article className="v13-case">

      {/* CASE STUDY HEADER */}
      <div className="v13-case-header">

        <div className="v13-case-id">
          <span>{project.number}</span>
          <i />
          <span>CASE STUDY</span>
        </div>

        <div className="v13-case-meta">
          <span>{project.category}</span>
          <span className="v13-case-meta-dot" />
          <span>{project.year}</span>
        </div>

      </div>


      {/* PROJECT IDENTITY */}
      <div className="v13-case-intro">

        <Reveal>
          <div>
            <p className="v13-case-eyebrow">
              SELECTED PROJECT / {project.number}
            </p>

            <h3 className="v13-case-title">
              {project.title}
            </h3>
          </div>
        </Reveal>

        <Reveal delay={0.05}>
          <p className="v13-case-summary">
            {project.description}
          </p>
        </Reveal>

      </div>


      {/* LARGE VISUAL */}
      <Reveal
        delay={0.08}
        y={45}
      >
        <div className="v13-case-visual">

          <div className="v13-browser-bar">

            <div className="v13-browser-dots">
              <span />
              <span />
              <span />
            </div>

            <div className="v13-browser-address">
              tcongs / selected-work / {project.number}
            </div>

            <span className="v13-browser-status">
              LIVE EXPERIENCE
            </span>

          </div>

          <div className="v13-case-visual-inner">
            <ProjectVisual
              theme={project.theme}
              number={project.number}
            />
          </div>

          <div className="v13-case-visual-caption">
            <span>
              {project.category}
            </span>

            <span>
              DIGITAL PRODUCT / {project.year}
            </span>
          </div>

        </div>
      </Reveal>


      {/* CASE STUDY DETAILS */}
      <div className="v13-case-details">

        <Reveal>
          <div className="v13-case-block">
            <div className="v13-case-block-label">
              <span>01</span>
              <p>THE PROBLEM</p>
            </div>

            <p className="v13-case-block-copy">
              {project.problem}
            </p>
          </div>
        </Reveal>


        <Reveal delay={0.05}>
          <div className="v13-case-block">
            <div className="v13-case-block-label">
              <span>02</span>
              <p>WHAT WE BUILT</p>
            </div>

            <p className="v13-case-block-copy">
              {project.built}
            </p>
          </div>
        </Reveal>


        <Reveal delay={0.1}>
          <div className="v13-case-block v13-case-outcome">
            <div className="v13-case-block-label">
              <span>03</span>
              <p>OUTCOME</p>
            </div>

            <p className="v13-case-outcome-copy">
              {project.outcome}
            </p>
          </div>
        </Reveal>

      </div>


      {/* FOOTER */}
      <div className="v13-case-footer">

        <div className="v13-case-tech">

          <span className="v13-tech-label">
            TECHNOLOGY / CAPABILITY
          </span>

          <div className="v13-tech-tags">
            {project.tags.map((tag) => (
              <span key={tag}>
                {tag}
              </span>
            ))}
          </div>

        </div>

        <a
          href="#contact"
          className="v13-case-cta"
        >
          <span>
            BUILD SOMETHING LIKE THIS
          </span>

          <i>
            <ArrowUpRight size={16} />
          </i>
        </a>

      </div>


      <div className="v13-case-accent" />

    </article>
  );
}
