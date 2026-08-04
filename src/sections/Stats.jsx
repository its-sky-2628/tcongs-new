import Container from "../components/Container";
import Reveal from "../components/Reveal";

import { stats } from "../data/stats";

export default function Stats() {
  return (
    <section
      id="about"
      className="
        proof-metrics-section
        border-y
        border-black/10
        bg-[#f3f0e9]
      "
    >
      <Container>
        <div className="proof-metrics-head">
          <span className="proof-metrics-kicker">
            BUILT FOR REAL PRODUCTS
          </span>

          <span className="proof-metrics-note">
            ONE TEAM · ONE WORKFLOW
          </span>
        </div>

        <div className="proof-metrics-grid">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.05}
              className="proof-metric-card"
            >
              <div className="proof-metric-top">
                <span className="proof-metric-number">
                  0{index + 1}
                </span>

                <span className="proof-metric-dot" />
              </div>

              <div className="proof-metric-content">
                <p className="proof-metric-value">
                  {stat.value}
                </p>

                <h3 className="proof-metric-label">
                  {stat.label}
                </h3>

                <p className="proof-metric-detail">
                  {stat.detail}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
