import { motion } from "framer-motion";
import {
  Check,
  Code2,
  Layers3,
  Zap,
} from "lucide-react";

export default function HeroSystemBadges() {
  return (
    <div className="hero-v15-badges">

      {/* SYSTEM ONLINE */}

      <motion.div
        initial={{
          opacity: 0,
          y: -15,
          scale: 0.95,
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
        }}
        transition={{
          duration: 0.7,
          delay: 0.9,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="
          hero-v15-badge
          hero-v15-badge-online
        "
      >
        <span className="hero-v15-live-dot" />

        <div>
          <small>
            STATUS
          </small>

          <strong>
            SYSTEM ONLINE
          </strong>
        </div>
      </motion.div>


      {/* PRODUCT SYSTEM */}

      <motion.div
        initial={{
          opacity: 0,
          x: -25,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.75,
          delay: 1.05,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="
          hero-v15-badge
          hero-v15-badge-product
        "
      >
        <div className="hero-v15-badge-icon">
          <Layers3 size={16} />
        </div>

        <div>
          <small>
            PRODUCT SYSTEM
          </small>

          <strong>
            Built to scale
          </strong>
        </div>

        <Zap
          size={14}
          className="hero-v15-badge-accent"
        />
      </motion.div>


      {/* ENGINEERING */}

      <motion.div
        initial={{
          opacity: 0,
          x: 25,
        }}
        animate={{
          opacity: 1,
          x: 0,
        }}
        transition={{
          duration: 0.75,
          delay: 1.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className="
          hero-v15-badge
          hero-v15-badge-engineering
        "
      >
        <div className="hero-v15-badge-icon">
          <Code2 size={16} />
        </div>

        <div>
          <small>
            ENGINEERING
          </small>

          <strong>
            Production ready
          </strong>
        </div>

        <Check
          size={14}
          className="hero-v15-badge-accent"
        />
      </motion.div>

    </div>
  );
}
