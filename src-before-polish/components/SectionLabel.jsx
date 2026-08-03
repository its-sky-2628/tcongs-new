export default function SectionLabel({
  children,
  light = false,
}) {
  return (
    <span
      className={`eyebrow ${
        light
          ? "text-white/60"
          : "text-black/55"
      }`}
    >
      {children}
    </span>
  );
}
