const capabilities = [
  "STRATEGY",
  "UI / UX",
  "WEB",
  "MOBILE",
  "COMMERCE",
  "GROWTH",
];

export default function CapabilitiesMarquee() {
  return (
    <div
      className="
        overflow-hidden
        border-y
        border-black/10
        bg-[#2563EB]
      "
    >
      <div className="capabilities-track flex w-max">
        {[...capabilities, ...capabilities].map(
          (item, index) => (
            <div
              key={`${item}-${index}`}
              className="
                flex
                shrink-0
                items-center
                gap-7
                py-5
                pr-7
              "
            >
              <span
                className="
                  whitespace-nowrap
                  text-sm
                  font-black
                  tracking-[-0.02em]
                "
              >
                {item}
              </span>

              <span className="text-xl">
                ✦
              </span>
            </div>
          )
        )}
      </div>
    </div>
  );
}
