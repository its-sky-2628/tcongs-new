import {
  MessageSquareMore,
  ShieldCheck,
  Clock3,
  LifeBuoy,
  ArrowUpRight,
} from "lucide-react";

const commitments = [
  {
    number: "01",
    title: "Transparent Communication",
    short: "Stay informed.",
    icon: MessageSquareMore,
    text:
      "Priorities, progress and important decisions stay visible throughout the project, so everyone knows what is happening and what comes next.",
  },
  {
    number: "02",
    title: "Quality Development",
    short: "Built with care.",
    icon: ShieldCheck,
    text:
      "We focus on usability, responsive behaviour, performance and maintainable engineering rather than treating development as simple implementation.",
  },
  {
    number: "03",
    title: "Focused Delivery",
    short: "Keep momentum.",
    icon: Clock3,
    text:
      "Clear milestones and focused execution help the project move consistently toward agreed delivery goals without unnecessary complexity.",
  },
  {
    number: "04",
    title: "Post-launch Support",
    short: "Keep improving.",
    icon: LifeBuoy,
    text:
      "Launch does not have to be the finish line. Products can continue evolving through improvements, support and future iterations.",
  },
];

export default function Guarantees() {
  return (
    <section
      id="commitments"
      className="final-trust"
    >
      <div className="final-trust-wrap">

        <div className="final-trust-head">

          <div>
            <p className="final-trust-kicker">
              THE TCONGS STANDARD
            </p>

            <h2>
              BUILT ON
              <br />
              <span>
                COMMITMENT.
              </span>
            </h2>
          </div>

          <p className="final-trust-copy">
            A strong product needs more than a polished
            interface. The way it is communicated, built,
            delivered and supported matters too.
          </p>

        </div>


        <div className="final-trust-grid">

          {commitments.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="final-trust-card"
              >

                <div className="final-trust-card-top">
                  <span>
                    {item.number}
                  </span>

                  <div>
                    <Icon size={21} />
                  </div>
                </div>

                <div className="final-trust-card-content">

                  <p className="final-trust-short">
                    {item.short}
                  </p>

                  <h3>
                    {item.title}
                  </h3>

                  <p className="final-trust-text">
                    {item.text}
                  </p>

                </div>

                <ArrowUpRight
                  size={18}
                  className="final-trust-arrow"
                />

              </article>
            );
          })}

        </div>

        <div className="final-trust-footer">
          <span>
            STRATEGY
          </span>
          <span>
            DESIGN
          </span>
          <span>
            ENGINEERING
          </span>
          <span>
            DELIVERY
          </span>
          <span>
            SUPPORT
          </span>
        </div>

      </div>
    </section>
  );
}
