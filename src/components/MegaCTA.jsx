import { useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";

export default function MegaCTA() {
  const sectionRef = useRef(null);

  const handleMove = (event) => {
    if (!sectionRef.current) return;

    const rect =
      sectionRef.current.getBoundingClientRect();

    sectionRef.current.style.setProperty(
      "--mega-x",
      `${event.clientX - rect.left}px`
    );

    sectionRef.current.style.setProperty(
      "--mega-y",
      `${event.clientY - rect.top}px`
    );
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMove}
      className="v3-mega-cta"
    >
      <div className="v3-mega-glow" />

      <div className="v3-mega-orb v3-mega-orb-a" />
      <div className="v3-mega-orb v3-mega-orb-b" />

      <div className="v3-wrap">
        <div className="v3-mega-inner">

          <div className="v3-mega-kicker">
            <span />
            YOUR NEXT PRODUCT STARTS HERE
          </div>

          <h2>
            HAVE AN
            <br />
            <span>IDEA?</span>
          </h2>

          <div className="v3-mega-subline">
            LET'S MAKE IT REAL.
          </div>

          <div className="v3-mega-bottom">

            <div>
              <p className="v3-mega-copy">
                Bring us the idea, challenge or opportunity.
                We'll help shape it into a clear, usable and
                scalable digital product.
              </p>

              <div className="v3-mega-tags">
                <span>STRATEGY</span>
                <span>DESIGN</span>
                <span>ENGINEERING</span>
                <span>LAUNCH</span>
              </div>
            </div>

            <div className="v3-mega-actions">

              <a
                href="#contact"
                className="v3-mega-primary"
              >
                START A PROJECT

                <span>
                  <ArrowUpRight size={21} />
                </span>
              </a>

              <a
                href="#work"
                className="v3-mega-secondary"
              >
                VIEW WORK
                <ArrowRight size={17} />
              </a>

            </div>
          </div>

          <div className="v3-mega-footer">
            <span>TCONGS / DIGITAL PRODUCT STUDIO</span>
            <span>DESIGN × TECHNOLOGY × GROWTH</span>
          </div>

        </div>
      </div>
    </section>
  );
}
