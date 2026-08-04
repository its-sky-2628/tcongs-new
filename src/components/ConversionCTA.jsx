import {
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import Container from "./Container";
import Reveal from "./Reveal";

export default function ConversionCTA() {
  return (
    <section className="final-conversion">

      <div className="final-conversion-glow final-conversion-glow-a" />
      <div className="final-conversion-glow final-conversion-glow-b" />

      <Container>

        <Reveal>
          <div className="final-conversion-inner">

            <div className="final-conversion-top">

              <div className="final-conversion-kicker">
                <span />
                YOUR NEXT PRODUCT CAN START HERE
              </div>

              <span className="final-conversion-index">
                TCONGS / 2026
              </span>

            </div>


            <h2>
              HAVE AN IDEA?
              <br />

              <span>
                LET'S TURN IT
              </span>

              <br />

              INTO A PRODUCT.
            </h2>


            <div className="final-conversion-bottom">

              <div>
                <p className="final-conversion-copy">
                  Bring us the idea, challenge or opportunity.
                  We'll help shape it into a clear, usable and
                  scalable digital product.
                </p>

                <div className="final-conversion-tags">
                  <span>STRATEGY</span>
                  <span>DESIGN</span>
                  <span>ENGINEERING</span>
                  <span>LAUNCH</span>
                </div>
              </div>


              <div className="final-conversion-actions">

                <a
                  href="#contact"
                  className="final-conversion-primary"
                >
                  START A PROJECT

                  <span>
                    <ArrowUpRight size={20} />
                  </span>
                </a>

                <a
                  href="#work"
                  className="final-conversion-secondary"
                >
                  EXPLORE OUR WORK
                  <ArrowRight size={16} />
                </a>

              </div>

            </div>


            <div className="final-conversion-footer">
              <span>
                DIGITAL PRODUCT STUDIO
              </span>

              <span>
                DESIGN × TECHNOLOGY × GROWTH
              </span>
            </div>

          </div>
        </Reveal>

      </Container>
    </section>
  );
}
