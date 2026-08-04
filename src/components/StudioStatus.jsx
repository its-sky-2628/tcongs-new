const items = [
  "STRATEGY",
  "UI / UX",
  "WEB DEVELOPMENT",
  "MOBILE",
  "PRODUCT ENGINEERING",
  "GROWTH",
];

export default function StudioStatus() {
  return (
    <div className="v3-status-strip">
      <div className="v3-status-track">
        {[...items, ...items].map(
          (item, index) => (
            <span key={`${item}-${index}`}>
              <i />
              {item}
            </span>
          )
        )}
      </div>
    </div>
  );
}
