import { useState } from "react";
import { ArrowUpRight } from "lucide-react";

import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";
import Reveal from "../components/Reveal";
import FaqItem from "../components/FaqItem";

import { faqs } from "../data/faqs";

export default function FAQ() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="faq"
      className="final-faq"
    >
      <Container>

        <div className="final-faq-layout">

          <Reveal>
            <aside className="final-faq-aside">

              <SectionLabel>
                FAQ
              </SectionLabel>

              <p>
                Practical answers about scope,
                timelines, pricing, technology
                and what happens after launch.
              </p>

              <a href="#contact">
                ASK SOMETHING ELSE

                <span>
                  <ArrowUpRight size={15} />
                </span>
              </a>

            </aside>
          </Reveal>


          <div className="final-faq-main">

            <Reveal>
              <p className="final-faq-kicker">
                BEFORE WE START
              </p>

              <h2>
                QUESTIONS?
                <br />

                <span>
                  START HERE.
                </span>
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="final-faq-meta">
                <span>
                  08 COMMON QUESTIONS
                </span>

                <span>
                  PROJECTS / PROCESS / SUPPORT
                </span>
              </div>
            </Reveal>

            <div className="final-faq-list">

              {faqs.map((item, index) => (
                <FaqItem
                  key={item.question}
                  item={item}
                  index={index}
                  open={active === index}
                  onToggle={() =>
                    setActive(
                      active === index
                        ? null
                        : index
                    )
                  }
                />
              ))}

            </div>

          </div>

        </div>

      </Container>
    </section>
  );
}
