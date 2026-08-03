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
        amount: 0.25,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="
        process-step
        group
        relative
        grid
        gap-8
        border-t
        border-black/10
        py-9
        md:grid-cols-[120px_1fr_1fr_auto]
        md:items-center
      "
    >
      {/* number */}

      <span
        className="
          text-[11px]
          font-black
          tracking-[0.15em]
          text-black/30
        "
      >
        {step.number} / 0{total}
      </span>

      {/* title */}

      <div>
        <span
          className="
            text-[9px]
            font-bold
            uppercase
            tracking-[0.16em]
            text-black/30
          "
        >
          {step.label}
        </span>

        <h3
          className="
            mt-2
            text-[clamp(2.2rem,4vw,4.5rem)]
            font-black
            leading-none
            tracking-[-0.06em]
          "
        >
          {step.title}
        </h3>
      </div>

      {/* description */}

      <p
        className="
          max-w-[420px]
          text-sm
          leading-6
          text-black/45
        "
      >
        {step.description}
      </p>

      {/* icon */}

      <div
        className="
          flex h-14 w-14
          items-center
          justify-center
          rounded-full
          border
          border-black/10
          transition-all
          duration-300
          group-hover:rotate-[-8deg]
          group-hover:border-black
          group-hover:bg-[#111111]
          group-hover:text-[#2563EB]
        "
      >
        <Icon size={19} />
      </div>
    </motion.article>
  );
}
