import {
  MessageCircleMore,
  ArrowUpRight,
} from "lucide-react";

import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";

import { clientExperience } from "../data/clientExperience";

export default function ClientExperience() {
  return (
    <section className="final-client-experience">
      <Container>

        <div className="final-client-head">

          <Reveal>
            <div>
              <SectionLabel>
                Working together
              </SectionLabel>

              <div className="final-client-icon">
                <MessageCircleMore size={24} />
              </div>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="final-client-kicker">
                HOW WE APPROACH COLLABORATION
              </p>

              <h2>
                GOOD WORK
                <br />
                <span>
                  STARTS WITH TRUST.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <p className="final-client-intro">
                The process matters as much as the output.
                We aim to make collaboration focused,
                transparent and easy to understand from
                beginning to end.
              </p>
            </Reveal>
          </div>

        </div>


        <div className="final-client-grid">

          {clientExperience.map((item, index) => (
            <Reveal
              key={item.number}
              delay={index * 0.06}
            >
              <article className="final-client-card">

                <div className="final-client-card-top">
                  <span>
                    {item.number}
                  </span>

                  <ArrowUpRight size={18} />
                </div>

                <div className="final-client-card-content">

                  <p>
                    {item.eyebrow}
                  </p>

                  <h3>
                    {item.title}
                  </h3>

                  <div />

                  <blockquote>
                    “{item.text}”
                  </blockquote>

                </div>

              </article>
            </Reveal>
          ))}

        </div>

        <div className="final-client-note">
          <span />
          <p>
            Clear thinking. Shared context. Better digital products.
          </p>
        </div>

      </Container>
    </section>
  );
}
