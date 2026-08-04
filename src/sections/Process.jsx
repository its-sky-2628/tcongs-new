import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";

import { processSteps } from "../data/process";

export default function Process() {
  return (
    <section
      id="process"
      className="final-process"
    >
      <Container>

        <div className="final-process-head">

          <Reveal>
            <div className="final-process-side">
              <SectionLabel>
                How we work
              </SectionLabel>

              <div className="final-process-index">
                <span>05</span>
                <p>
                  CONNECTED
                  <br />
                  PHASES
                </p>
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="final-process-kicker">
                FROM FIRST CONVERSATION TO RELEASE
              </p>

              <h2 className="final-process-title">
                CLEAR FROM
                <br />
                <span>
                  START TO SHIP.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="final-process-intro">
                <p>
                  One connected delivery journey from understanding
                  the problem to designing, building, testing and
                  launching the product.
                </p>

                <span>
                  IDEA → LAUNCH
                </span>
              </div>
            </Reveal>
          </div>

        </div>


        <Reveal delay={0.1}>
          <div className="final-process-map">

            <div className="final-process-map-top">
              <span>PRODUCT JOURNEY</span>
              <span>01 — 05</span>
            </div>

            <div className="final-process-line">
              <i />
            </div>

            <div className="final-process-labels">
              {processSteps.map((step) => (
                <div key={step.number}>
                  <span>{step.number}</span>
                  <strong>{step.title}</strong>
                </div>
              ))}
            </div>

          </div>
        </Reveal>


        <div className="final-process-steps">

          {processSteps.map((step, index) => {
            const Icon = step.icon;

            return (
              <Reveal
                key={step.number}
                delay={index * 0.04}
              >
                <article className="final-process-step">

                  <div className="final-process-number">
                    {step.number}
                  </div>

                  <div className="final-process-icon">
                    <Icon size={22} />
                  </div>

                  <div className="final-process-step-title">
                    <span>
                      {step.phase}
                    </span>

                    <h3>
                      {step.title}
                    </h3>
                  </div>

                  <div className="final-process-description">
                    <span>
                      {step.label}
                    </span>

                    <p>
                      {step.description}
                    </p>
                  </div>

                  <div className="final-process-arrow">
                    →
                  </div>

                </article>
              </Reveal>
            );
          })}

        </div>

      </Container>
    </section>
  );
}
