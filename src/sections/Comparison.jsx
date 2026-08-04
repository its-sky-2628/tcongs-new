import { useState } from "react";
import { Check, Minus } from "lucide-react";

import Container from "../components/Container";
import Reveal from "../components/Reveal";

const rows = [
  {
    label: "Product thinking",
    typical: false,
    tcongs: true,
  },
  {
    label: "Design + development",
    typical: true,
    tcongs: true,
  },
  {
    label: "Flexible collaboration",
    typical: false,
    tcongs: true,
  },
  {
    label: "Transparent workflow",
    typical: false,
    tcongs: true,
  },
  {
    label: "Growth-focused approach",
    typical: false,
    tcongs: true,
  },
];

function Status({ active }) {
  return active ? (
    <span
      className="
        flex h-8 w-8
        items-center
        justify-center
        rounded-full
        bg-[#315BEF]
        text-black
      "
    >
      <Check size={14} strokeWidth={3} />
    </span>
  ) : (
    <span
      className="
        flex h-8 w-8
        items-center
        justify-center
        rounded-full
        bg-white/5
        text-white/25
      "
    >
      <Minus size={14} />
    </span>
  );
}

export default function Comparison() {
  const [activeRow, setActiveRow] = useState(null);

  return (
    <section
      className="
        bg-[#111111]
        py-24
        text-white
        md:py-32
      "
    >
      <Container>
        <Reveal>
          <div
            className="
              flex
              flex-col
              gap-6
              border-b
              border-white/10
              pb-12
              md:flex-row
              md:items-end
              md:justify-between
            "
          >
            <h2
              className="
                max-w-[850px]
                text-[clamp(3rem,6vw,6.5rem)]
                font-black
                leading-[0.9]
                tracking-[-0.065em]
              "
            >
              NOT JUST ANOTHER
              <br />

              <span className="text-white/20">
                DEV AGENCY.
              </span>
            </h2>

            <p
              className="
                max-w-[330px]
                text-sm
                leading-6
                text-white/40
              "
            >
              One connected team across strategy, design and
              engineering — built around the product instead
              of disconnected handoffs.
            </p>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-12 overflow-hidden">
            <div
              className="
                grid
                grid-cols-[1.5fr_.7fr_.7fr]
                border-b
                border-white/10
                pb-5
              "
            >
              <span />

              <span
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-white/30
                "
              >
                Typical
              </span>

              <span
                className="
                  text-[10px]
                  font-bold
                  uppercase
                  tracking-[0.14em]
                  text-[#315BEF]
                "
              >
                Tcongs
              </span>
            </div>

            {rows.map((row, index) => {
              const isActive = activeRow === index;

              return (
                <button
                  key={row.label}
                  type="button"
                  onClick={() =>
                    setActiveRow(isActive ? null : index)
                  }
                  className={`comparison-row
                    grid
                    w-full
                    min-h-[86px]
                    grid-cols-[1.5fr_.7fr_.7fr]
                    items-center
                    border-b
                    border-white/10
                    text-left
                    ${isActive ? "comparison-row-active" : ""}
                  `}
                >
                  <p
                    className="
                      comparison-row-title
                      pr-4
                      text-base
                      font-semibold
                      tracking-[-0.02em]
                      md:text-lg
                    "
                  >
                    {row.label}
                  </p>

                  <Status active={row.typical} />

                  <Status active={row.tcongs} />
                </button>
              );
            })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
