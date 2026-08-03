import { motion } from "framer-motion";

export default function ProcessStep({
  step,
  index,
  total,
}) {
  const Icon = step.icon;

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
        amount: 0.35,
      }}
      transition={{
        duration: 0.65,
        delay: index * 0.05,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="
        process-step-new
        group
        relative
        grid
        gap-7
        border-t
        border-black/15
        py-10
        md:grid-cols-[110px_1fr_1fr_70px]
        md:items-center
        md:py-12
      "
    >
      <div>
        <span
          className="
            text-[11px]
            font-black
            tracking-[0.16em]
            text-[#315BEF]
          "
        >
          {step.number}
        </span>

        <span
          className="
            ml-1
            text-[10px]
            font-bold
            text-black/25
          "
        >
          / 0{total}
        </span>
      </div>

      <div>
        <span
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.18em]
            text-black/35
          "
        >
          {step.label}
        </span>

        <h3
          className="
            mt-2
            text-[clamp(2.5rem,4vw,4.7rem)]
            font-black
            leading-[0.92]
            tracking-[-0.065em]
            text-black
            transition-colors
            duration-300
            group-hover:text-[#315BEF]
          "
        >
          {step.title}
        </h3>
      </div>

      <p
        className="
          max-w-[440px]
          text-[15px]
          leading-7
          text-black/55
        "
      >
        {step.description}
      </p>

      <div
        className="
          flex
          h-14
          w-14
          items-center
          justify-center
          rounded-full
          border
          border-black/15
          bg-transparent
          transition-all
          duration-300
          group-hover:rotate-[-8deg]
          group-hover:border-[#315BEF]
          group-hover:bg-[#315BEF]
          group-hover:text-white
        "
      >
        <Icon size={19} />
      </div>

      <div
        className="
          absolute
          bottom-0
          left-0
          h-[2px]
          w-0
          bg-[#315BEF]
          transition-all
          duration-500
          group-hover:w-full
        "
      />
    </motion.article>
  );
}
