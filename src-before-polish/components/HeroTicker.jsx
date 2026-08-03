const items = [
  "Web Development",
  "Product Design",
  "Mobile Apps",
  "E-Commerce",
  "UI / UX",
  "Digital Strategy",
];

export default function HeroTicker() {
  return (
    <div
      className="
        overflow-hidden
        border-y
        border-black/10
        bg-[#2563EB]
      "
    >
      <div className="ticker-track flex w-max">
        {[...items, ...items].map(
          (item, index) => (
            <div
              key={`${item}-${index}`}
              className="
                flex
                shrink-0
                items-center
                gap-8
                px-7
                py-4
              "
            >
              <span
                className="
                  whitespace-nowrap
                  text-[11px]
                  font-black
                  uppercase
                  tracking-[0.12em]
                "
              >
                {item}
              </span>

              <span className="text-lg">
                ✦
              </span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
