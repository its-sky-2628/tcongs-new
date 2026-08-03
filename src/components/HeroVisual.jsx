import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Code2,
  Layers3,
} from "lucide-react";

export default function HeroVisual() {
  return (
    <div
      className="
        relative
        h-[430px]
        overflow-hidden
        rounded-[32px]
        bg-[#111111]
        md:h-[540px]
      "
    >
      {/* grid */}

      <div
        className="
          absolute inset-0
          opacity-[0.13]
          [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* glow */}

      <div
        className="
          absolute
          left-1/2 top-1/2
          h-[300px] w-[300px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#315BEF]
          opacity-20
          blur-[90px]
        "
      />

      {/* number */}

      <span
        className="
          absolute
          left-7 top-7
          text-[12px]
          font-bold
          uppercase
          tracking-[0.16em]
          text-white/40
        "
      >
        Digital / 001
      </span>

      {/* main floating card */}

      <motion.div
        animate={{
          y: [0, -12, 0],
          rotate: [-3, -1, -3],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          left-[12%]
          top-[25%]
          w-[76%]
          rounded-[24px]
          border
          border-white/10
          bg-white/[0.08]
          p-5
          shadow-2xl
          backdrop-blur-xl
        "
      >
        <div className="flex items-center justify-between">
          <div className="flex gap-1.5">
            <span className="h-2 w-2 rounded-full bg-white/30" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/10" />
          </div>

          <Code2
            size={17}
            className="text-[#315BEF]"
          />
        </div>

        <div className="mt-12">
          <p className="text-[12px] font-bold uppercase tracking-[0.15em] text-white/50">
            Tcongs Studio
          </p>

          <h3 className="mt-3 max-w-[320px] text-3xl font-bold leading-[0.95] tracking-[-0.05em] text-white md:text-4xl">
            BUILDING WHAT'S
            <br />
            NEXT.
          </h3>
        </div>

        <div className="mt-12 flex items-end justify-between">
          <div className="flex items-center gap-2 text-[13px] text-white/55">
            <Layers3 size={14} />
            Digital Products
          </div>

          <div
            className="
              flex h-11 w-11
              items-center
              justify-center
              rounded-full
              bg-[#315BEF]
              text-black
            "
          >
            <ArrowUpRight size={18} />
          </div>
        </div>
      </motion.div>

      {/* floating label */}

      <motion.div
        animate={{
          y: [0, 10, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          bottom-7 left-7
          rounded-full
          border
          border-white/10
          bg-black/40
          px-4 py-2
          text-[11px]
          font-bold
          uppercase
          tracking-[0.14em]
          text-white/60
          backdrop-blur
        "
      >
        Design × Development
      </motion.div>
    </div>
  );
}
