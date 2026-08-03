import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function WhyCard({
  item,
  index,
}) {
  const Icon = item.icon;

  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 35,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.07,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="
        group
        relative
        min-h-[340px]
        overflow-hidden
        rounded-[24px]
        border
        border-black/10
        bg-white/20
        p-7
        transition-all
        duration-500
        hover:-translate-y-1
        hover:border-[#2563EB]/50
        hover:bg-white/40
        hover:shadow-[0_20px_60px_rgba(0,0,0,0.07)]
        md:p-8
      "
    >
      {/* Blue hover glow */}
      <div
        className="
          pointer-events-none
          absolute
          -right-20
          -top-20
          h-44
          w-44
          rounded-full
          bg-[#2563EB]/0
          blur-[60px]
          transition-all
          duration-500
          group-hover:bg-[#2563EB]/10
        "
      />

      {/* Top */}
      <div className="relative z-10 flex items-start justify-between">
        <span
          className="
            text-[10px]
            font-black
            tracking-[0.16em]
            text-black/30
          "
        >
          {item.number}
        </span>

        <div
          className="
            flex
            h-11
            w-11
            items-center
            justify-center
            rounded-full
            border
            border-black/10
            text-black
            transition-all
            duration-300
            group-hover:border-[#2563EB]
            group-hover:bg-[#2563EB]
            group-hover:text-white
          "
        >
          <Icon size={17} />
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 mt-20">
        <h3
          className="
            max-w-[300px]
            text-[clamp(1.8rem,2.5vw,2.6rem)]
            font-bold
            leading-[1]
            tracking-[-0.05em]
          "
        >
          {item.title}
        </h3>

        <p
          className="
            mt-5
            max-w-[360px]
            text-sm
            leading-6
            text-black/50
          "
        >
          {item.description}
        </p>
      </div>

      {/* Arrow */}
      <ArrowUpRight
        size={18}
        className="
          absolute
          bottom-7
          right-7
          z-10
          translate-y-2
          text-[#2563EB]
          opacity-0
          transition-all
          duration-300
          group-hover:translate-y-0
          group-hover:opacity-100
        "
      />

      {/* Bottom accent line */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-[3px]
          w-0
          bg-[#2563EB]
          transition-all
          duration-500
          group-hover:w-full
        "
      />
    </motion.article>
  );
}
