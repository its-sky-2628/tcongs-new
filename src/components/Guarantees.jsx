import {
  ArrowUpRight,
  MessageSquareMore,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const items = [
  {
    number: "01",
    title: "Clear communication",
    icon: MessageSquareMore,
    text:
      "Priorities, progress and important decisions stay visible throughout the project.",
  },
  {
    number: "02",
    title: "Quality first",
    icon: Sparkles,
    text:
      "Design and engineering decisions focus on usability, performance and maintainability.",
  },
  {
    number: "03",
    title: "Beyond launch",
    icon: ShieldCheck,
    text:
      "We think beyond handoff and build digital products with future evolution in mind.",
  },
];

export default function Guarantees() {
  return (
    <section className="v3-guarantees">
      <div className="v3-wrap">
        <div className="v3-heading">
          <div>
            <p className="v3-kicker">
              THE TCONGS STANDARD
            </p>

            <h2>
              BUILT ON
              <br />
              <span>TRUST.</span>
            </h2>
          </div>

          <p className="v3-heading-copy">
            Great products depend on more than code.
            The process, communication and decisions
            behind the work matter too.
          </p>
        </div>

        <div className="v3-guarantee-grid">
          {items.map((item) => {
            const Icon = item.icon;

            return (
              <article
                key={item.number}
                className="v3-guarantee"
              >
                <div className="v3-guarantee-top">
                  <span>{item.number}</span>

                  <div>
                    <Icon size={19} />
                  </div>
                </div>

                <div className="v3-guarantee-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>

                <ArrowUpRight
                  className="v3-guarantee-arrow"
                  size={19}
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
