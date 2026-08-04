import {
  ArrowUpRight,
  MessageSquareMore,
  ShieldCheck,
  Clock3,
  LifeBuoy,
} from "lucide-react";

const items = [
  {
    number: "01",
    title: "Transparent Communication",
    icon: MessageSquareMore,
    text:
      "Priorities, progress and important decisions stay visible throughout the project — without unnecessary guesswork.",
  },

  {
    number: "02",
    title: "Quality Development",
    icon: ShieldCheck,
    text:
      "We build around usability, performance, responsive behaviour and maintainable engineering decisions.",
  },

  {
    number: "03",
    title: "On-Time Delivery",
    icon: Clock3,
    text:
      "Clear milestones and focused execution keep the project moving toward agreed delivery goals.",
  },

  {
    number: "04",
    title: "Post-launch Support",
    icon: LifeBuoy,
    text:
      "Launch is not treated as the end. We can help refine, improve and evolve the product as real needs emerge.",
  },
];

export default function Guarantees() {
  return (
    <section
      className="v3-guarantees"
      id="commitments"
    >
      <div className="v3-wrap">

        <div className="v3-heading">
          <div>
            <p className="v3-kicker">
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

          <p className="v3-heading-copy">
            Great digital products depend on more than
            code. Communication, quality, delivery and
            support shape the experience too.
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

                  <span>
                    {item.number}
                  </span>

                  <div>
                    <Icon size={20} />
                  </div>

                </div>

                <div className="v3-guarantee-copy">

                  <h3>
                    {item.title}
                  </h3>

                  <p>
                    {item.text}
                  </p>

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
