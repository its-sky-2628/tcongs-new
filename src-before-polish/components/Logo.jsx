export default function Logo({
  light = false,
}) {
  return (
    <a
      href="#home"
      aria-label="Tcongs home"
      className={`
        relative z-10
        inline-flex items-center
        text-[22px]
        font-black
        tracking-[-0.06em]
        ${
          light
            ? "text-white"
            : "text-[#111111]"
        }
      `}
    >
      TCONGS
      <sup className="ml-1 text-[7px] font-bold tracking-normal">
        ®
      </sup>
    </a>
  );
}
