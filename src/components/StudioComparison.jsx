import {
  Check,
  Minus,
  ArrowUpRight,
} from "lucide-react";

const rows = [
  {
    number: "01",
    label: "Product thinking",
    freelancer: "Varies",
    agency: "Often",
    tcongs: "Built in",
  },
  {
    number: "02",
    label: "Design + development",
    freelancer: "Limited",
    agency: "Separate teams",
    tcongs: "One workflow",
  },
  {
    number: "03",
    label: "Direct communication",
    freelancer: "Direct",
    agency: "Layered",
    tcongs: "Direct",
  },
  {
    number: "04",
    label: "Flexible collaboration",
    freelancer: "High",
    agency: "Structured",
    tcongs: "Flexible",
  },
  {
    number: "05",
    label: "Scalable engineering",
    freelancer: "Varies",
    agency: "Available",
    tcongs: "Product-led",
  },
  {
    number: "06",
    label: "Post-launch support",
    freelancer: "Varies",
    agency: "Add-on",
    tcongs: "Continued",
  },
];

function Value({
  children,
  positive = false,
  muted = false,
}) {
  return (
    <div
      className={`
        v12-comparison-value
        ${positive ? "v12-comparison-positive" : ""}
        ${muted ? "v12-comparison-muted" : ""}
      `}
    >
      <span className="v12-value-icon">
        {positive ? (
          <Check size={13} strokeWidth={3} />
        ) : (
          <Minus size={12} strokeWidth={2} />
        )}
      </span>

      <span>{children}</span>
    </div>
  );
}

export default function StudioComparison() {
  return (
    <section
      className="v12-comparison"
      id="comparison"
    >
      <div className="v12-comparison-wrap">

        <div className="v12-comparison-heading">

          <div>
            <p className="v12-comparison-kicker">
              WHY TCONGS
            </p>

            <h2>
              THREE WAYS
              <br />

              <span>TO BUILD.</span>
            </h2>
          </div>

          <div className="v12-comparison-intro">
            <p>
              The difference is not simply who writes the
              code. It is how strategy, design, engineering
              and communication work together throughout
              the product journey.
            </p>

            <a href="#contact">
              <span>WORK WITH TCONGS</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

        </div>

        <div className="v12-comparison-shell">

          <div className="v12-comparison-scroll">

            <div className="v12-comparison-table">

              <div className="v12-comparison-head">

                <div className="v12-capability-head">
                  <span>COMPARISON</span>
                  <strong>CAPABILITY</strong>
                </div>

                <div className="v12-model-head">
                  <span>OPTION 01</span>
                  <strong>FREELANCER</strong>
                </div>

                <div className="v12-model-head">
                  <span>OPTION 02</span>
                  <strong>TRADITIONAL AGENCY</strong>
                </div>

                <div className="v12-model-head v12-tcongs-head">
                  <span>OPTION 03</span>

                  <strong>
                    TCONGS
                  </strong>

                  <small>
                    CONNECTED PRODUCT TEAM
                  </small>
                </div>

              </div>

              <div className="v12-comparison-body">

                {rows.map((row) => (
                  <div
                    className="v12-comparison-row"
                    key={row.number}
                  >

                    <div className="v12-comparison-label">
                      <span>{row.number}</span>
                      <strong>{row.label}</strong>
                    </div>

                    <Value muted>
                      {row.freelancer}
                    </Value>

                    <Value muted>
                      {row.agency}
                    </Value>

                    <Value positive>
                      {row.tcongs}
                    </Value>

                  </div>
                ))}

              </div>

            </div>

          </div>

          <div className="v12-comparison-footer">

            <div>
              <span className="v12-footer-dot" />

              <p>
                TCONGS combines product thinking,
                design and engineering inside one
                connected delivery workflow.
              </p>
            </div>

            <span className="v12-footer-mark">
              T / 03
            </span>

          </div>

        </div>

      </div>
    </section>
  );
}
