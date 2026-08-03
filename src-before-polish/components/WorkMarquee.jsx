const words = [
  "DESIGN",
  "DEVELOP",
  "LAUNCH",
  "GROW",
];

export default function WorkMarquee() {
  return (
    <section
      className="
        overflow-hidden
        border-y
        border-white/10
        bg-[#111111]
        py-6
        text-white
        md:py-9
      "
    >
      <div className="work-marquee flex w-max">
        {[...words, ...words].map(
          (word, index) => (
            <div
              key={`${word}-${index}`}
              className="
                flex
                shrink-0
                items-center
                gap-8
                pr-8
              "
            >
              <span
                className="
                  whitespace-nowrap
                  text-[clamp(3rem,7vw,7rem)]
                  font-black
                  leading-none
                  tracking-[-0.065em]
                "
              >
                {word}
              </span>

              <span
                className="
                  text-[clamp(2rem,5vw,5rem)]
                  text-[#2563EB]
                "
              >
                ✦
              </span>
            </div>
          )
        )}
      </div>
    </section>
  );
}
