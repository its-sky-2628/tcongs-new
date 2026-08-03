import { ArrowUpRight } from "lucide-react";

export default function ArrowButton({
  children,
  href = "#",
  dark = true,
  className = "",
}) {
  return (
    <a
      href={href}
      className={`
        group inline-flex
        items-center gap-5
        rounded-full
        px-6 py-3
        text-sm font-bold
        transition-all
        duration-300
        ${
          dark
            ? "bg-[#111111] text-white hover:bg-[#2563EB] hover:text-black"
            : "bg-[#2563EB] text-black hover:bg-white"
        }
        ${className}
      `}
    >
      <span>{children}</span>

      <span
        className="
          flex h-9 w-9
          items-center justify-center
          rounded-full
          bg-white/10
          transition-transform
          duration-300
          group-hover:rotate-45
        "
      >
        <ArrowUpRight size={17} />
      </span>
    </a>
  );
}
