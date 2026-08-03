export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="
        fixed
        left-4
        top-4
        z-[10000]
        -translate-y-24
        rounded-full
        bg-[#315BEF]
        px-5
        py-3
        text-xs
        font-black
        text-[#111111]
        transition-transform
        focus:translate-y-0
      "
    >
      Skip to content
    </a>
  );
}
