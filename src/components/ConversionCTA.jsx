import { ArrowUpRight, ArrowRight } from "lucide-react";
import Container from "./Container";
import Reveal from "./Reveal";

export default function ConversionCTA() {
  return (
    <section className="conversion-cta">
      <Container>
        <Reveal>
          <div className="conversion-cta-inner">

            <div className="conversion-cta-kicker">
              <span className="conversion-live-dot" />
              HAVE SOMETHING IN MIND?
            </div>

            <h2>
              READY TO BUILD?
              <br />
              <span>LET'S SHIP IT.</span>
            </h2>

            <div className="conversion-cta-bottom">
              <p>
                Bring us the idea, challenge or opportunity.
                We'll help turn it into a clear, usable and
                scalable digital product.
              </p>

              <div className="conversion-cta-actions">

                <a
                  href="#contact"
                  className="conversion-primary"
                >
                  START A PROJECT

                  <span>
                    <ArrowUpRight size={18} />
                  </span>
                </a>

                <a
                  href="#work"
                  className="conversion-secondary"
                >
                  VIEW OUR WORK
                  <ArrowRight size={16} />
                </a>

              </div>
            </div>

            <div className="conversion-meta">
              <span>STRATEGY</span>
              <span>DESIGN</span>
              <span>ENGINEERING</span>
              <span>GROWTH</span>
            </div>

          </div>
        </Reveal>
      </Container>
    </section>
  );
}
