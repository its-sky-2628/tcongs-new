import { motion } from "framer-motion";
import {
  Code2,
  Layers3,
  Zap,
  Check,
} from "lucide-react";

export default function HeroSystemBadges() {
  return (
    <div
      className="
        pointer-events-none
        absolute
        inset-0
        z-20
        hidden
        lg:block
      "
    >
      {/* TOP STATUS */}

      <motion.div
        initial={{
          opacity: 0,
          y: 15,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.8,
          delay: 1,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="
          hero-system-card
          absolute
          right-[-18px]
          top-[15%]
        "
      >
        <span className="hero-live-dot" />

        <span>
          SYSTEM ONLINE
        </span>
      </motion.div>


      {/* ENGINEERING */}

      <motion.div
        initial={{
          opacity: 0,
          x: 20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.8,
          delay: 1.15,
        }}
        className="
          hero-floating-card
          absolute
          bottom-[23%]
          right-[-35px]
        "
      >
        <div className="hero-floating-icon">
          <Code2 size={15} />
        </div>

        <div>
          <span className="hero-card-label">
            ENGINEERING
          </span>

          <strong>
            Production ready
          </strong>
        </div>

        <Check
          size={14}
          className="text-[#315BEF]"
        />
      </motion.div>


      {/* PRODUCT SYSTEM */}

      <motion.div
        initial={{
          opacity: 0,
          x: -20,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.8,
          delay: 1.3,
        }}
        className="
          hero-floating-card
          absolute
          bottom-[8%]
          left-[-35px]
        "
      >
        <div className="hero-floating-icon">
          <Layers3 size={15} />
        </div>

        <div>
          <span className="hero-card-label">
            PRODUCT SYSTEM
          </span>

          <strong>
            Built to scale
          </strong>
        </div>

        <Zap
          size={14}
          className="text-[#315BEF]"
        />
      </motion.div>
    </div>
  );
}
