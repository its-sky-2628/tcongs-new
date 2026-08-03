import { useState } from "react";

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
      className="
        bg-[#f3f0e9]
        py-24
        md:py-32
      "
    >
      <Container>
        <div
          className="
            grid
            gap-14
            lg:grid-cols-[.65fr_1.35fr]
          "
        >
          <Reveal>
            <div className="lg:sticky lg:top-32">
              <SectionLabel>
                FAQ
              </SectionLabel>

              <p
                className="
                  mt-8
                  max-w-[300px]
                  text-sm
                  leading-6
                  text-black/45
                "
              >
                A few common questions about
                projects, collaboration and how
                working with Tcongs can begin.
              </p>
            </div>
          </Reveal>

          <div>
            <Reveal>
              <h2
                className="
                  mb-16
                  text-[clamp(3.5rem,7vw,7.5rem)]
                  font-black
                  leading-[0.88]
                  tracking-[-0.07em]
                "
              >
                QUESTIONS?
                <br />

                <span className="text-black/20">
                  START HERE.
                </span>
              </h2>
            </Reveal>

            <div
              className="
                border-b
                border-black/10
              "
            >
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
