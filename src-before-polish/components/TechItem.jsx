import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function TechItem({
  item,
  index,
}) {
  return (
    <motion.article
      initial={{
        opacity: 0,
        y: 25,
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
        duration: 0.6,
        delay: index * 0.035,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="
        tech-item
        group
        relative
        min-h-[210px]
        overflow-hidden
        border
        border-white/10
        bg-white/[0.025]
        p-6
        transition-all
        duration-400
        hover:bg-[#2563EB]
        md:p-7
      "
    >
      <div className="flex items-start justify-between">
        <span
          className="
            flex h-11 w-11
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            text-[10px]
            font-black
            tracking-[0.08em]
            text-[#2563EB]
            transition-all
            duration-300
            group-hover:border-black/10
            group-hover:bg-black
          "
        >
          {item.code}
        </span>

        <ArrowUpRight
          size={17}
          className="
            translate-y-2
            text-black
            opacity-0
            transition-all
            duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
          "
        />
      </div>

      <div className="absolute bottom-6 left-6 md:bottom-7 md:left-7">
        <p
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.14em]
            text-white/25
            transition-colors
            group-hover:text-black/40
          "
        >
          {item.category}
        </p>

        <h3
          className="
            mt-2
            text-2xl
            font-bold
            tracking-[-0.05em]
            text-white
            transition-colors
            group-hover:text-black
          "
        >
          {item.name}
        </h3>
      </div>
    </motion.article>
  );
}
