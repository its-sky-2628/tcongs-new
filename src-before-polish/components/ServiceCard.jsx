import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import {
  startProjectInquiry,
} from "../utils/projectInquiry";

export default function ServiceCard({
  service,
  index,
}) {
  const Icon = service.icon;

  return (
    <motion.article
      onClick={() =>
        startProjectInquiry(service.title)
      }
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          startProjectInquiry(
            service.title
          );
        }
      }}
      initial={{
        opacity: 0,
        y: 45,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.15,
      }}
      transition={{
        duration: 0.7,
        delay: index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="
        service-card
        cursor-pointer
        group
        relative
        flex
        min-h-[430px]
        flex-col
        overflow-hidden
        border
        border-white/10
        bg-white/[0.035]
        p-7
        transition-colors
        duration-500
        hover:bg-[#2563EB]
        md:p-9
      "
    >
      {/* large background number */}

      <span
        className="
          pointer-events-none
          absolute
          -right-3
          -top-8
          text-[130px]
          font-black
          leading-none
          tracking-[-0.08em]
          text-white/[0.025]
          transition-colors
          duration-500
          group-hover:text-black/[0.05]
        "
      >
        {service.number}
      </span>

      {/* top */}

      <div className="relative z-10 flex items-start justify-between">
        <span
          className="
            text-[11px]
            font-bold
            tracking-[0.14em]
            text-white/35
            transition-colors
            group-hover:text-black/45
          "
        >
          {service.number}
        </span>

        <div
          className="
            flex h-12 w-12
            items-center
            justify-center
            rounded-full
            border
            border-white/10
            text-[#2563EB]
            transition-all
            duration-500
            group-hover:border-black/10
            group-hover:bg-black
            group-hover:text-[#2563EB]
          "
        >
          <Icon size={19} />
        </div>
      </div>

      {/* content */}

      <div className="relative z-10 mt-auto">
        <span
          className="
            text-[10px]
            font-bold
            uppercase
            tracking-[0.16em]
            text-white/25
            transition-colors
            group-hover:text-black/40
          "
        >
          {service.shortTitle}
        </span>

        <h3
          className="
            mt-3
            max-w-[350px]
            text-[clamp(2rem,3vw,3rem)]
            font-bold
            leading-[0.95]
            tracking-[-0.055em]
            text-white
            transition-colors
            group-hover:text-black
          "
        >
          {service.title}
        </h3>

        <p
          className="
            mt-5
            max-w-[390px]
            text-sm
            leading-6
            text-white/40
            transition-colors
            group-hover:text-black/60
          "
        >
          {service.description}
        </p>

        <div
          className="
            mt-7
            flex
            flex-wrap
            gap-2
          "
        >
          {service.tags.map((tag) => (
            <span
              key={tag}
              className="
                rounded-full
                border
                border-white/10
                px-3 py-1.5
                text-[9px]
                font-bold
                uppercase
                tracking-[0.1em]
                text-white/35
                transition-colors
                group-hover:border-black/15
                group-hover:text-black/55
              "
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* arrow */}

      <ArrowUpRight
        size={22}
        className="
          absolute
          bottom-8
          right-8
          translate-y-3
          opacity-0
          text-black
          transition-all
          duration-300
          group-hover:translate-y-0
          group-hover:opacity-100
        "
      />
    </motion.article>
  );
}
