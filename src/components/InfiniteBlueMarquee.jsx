const defaultItems = [
  "WEB DEVELOPMENT",
  "PRODUCT DESIGN",
  "MOBILE APPS",
  "E-COMMERCE",
  "UI / UX",
  "DIGITAL STRATEGY",
];

export default function InfiniteBlueMarquee({
  items = defaultItems,
}) {
  /*
    Items ko enough times repeat kar rahe hain
    so ek group viewport se hamesha wider rahe.
  */
  const repeatedItems = [
    ...items,
    ...items,
    ...items,
  ];

  const Group = ({ hidden = false }) => (
    <div
      className="blue-marquee-group"
      aria-hidden={hidden ? "true" : undefined}
    >
      {repeatedItems.map((item, index) => (
        <div
          className="blue-marquee-item"
          key={`${hidden ? "copy" : "main"}-${item}-${index}`}
        >
          <span className="blue-marquee-text">
            {item}
          </span>

          <span
            className="blue-marquee-star"
            aria-hidden="true"
          >
            ✦
          </span>
        </div>
      ))}
    </div>
  );

  return (
    <div className="blue-marquee">
      <div className="blue-marquee-track">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
