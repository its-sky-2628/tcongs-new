import { Check, Minus } from "lucide-react";

const rows = [
  {
    label: "Connected product thinking",
    freelancer: false,
    agency: true,
    tcongs: true,
  },
  {
    label: "Design + development together",
    freelancer: false,
    agency: false,
    tcongs: true,
  },
  {
    label: "Flexible collaboration",
    freelancer: true,
    agency: false,
    tcongs: true,
  },
  {
    label: "Transparent workflow",
    freelancer: true,
    agency: false,
    tcongs: true,
  },
  {
    label: "Growth-focused approach",
    freelancer: false,
    agency: true,
    tcongs: true,
  },
];

function Status({ active, highlight = false }) {
  return (
    <span
      className={`v3-status ${active ? "yes" : "no"} ${
        highlight ? "highlight" : ""
      }`}
    >
      {active ? (
        <Check size={15} strokeWidth={3} />
      ) : (
        <Minus size={15} />
      )}
    </span>
  );
}

export default function StudioComparison() {
  return (
    <section className="v3-comparison">
      <div className="v3-wrap">

        <div className="v3-heading v3-heading-dark">
          <div>
            <p className="v3-kicker">
              WHY TCONGS
            </p>

            <h2>
              CHOOSE HOW
              <br />
              <span>YOU BUILD.</span>
            </h2>
          </div>

          <p className="v3-heading-copy">
            Different working models create different
            product experiences. TCONGS connects strategy,
            design and development inside one workflow.
          </p>
        </div>

        <div className="v3-comparison-scroll">
          <div className="v3-comparison-table">

            <div className="v3-comparison-head">
              <span>CAPABILITY</span>
              <span>FREELANCER</span>
              <span>AGENCY</span>
              <span className="v3-tcongs-title">
                TCONGS
              </span>
            </div>

            {rows.map((row, index) => (
              <div
                className="v3-comparison-row"
                key={row.label}
              >
                <div className="v3-comparison-label">
                  <span>0{index + 1}</span>
                  <strong>{row.label}</strong>
                </div>

                <Status active={row.freelancer} />
                <Status active={row.agency} />

                <Status
                  active={row.tcongs}
                  highlight
                />
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}
