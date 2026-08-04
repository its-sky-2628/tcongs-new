import { motion } from "framer-motion";

export default function HeroVisual() {
  return (
    <div className="tcongs-lab">

      <div className="tcongs-lab-grid" />
      <div className="tcongs-lab-light" />

      <motion.div
        className="lab-sheet lab-sheet-back"
        animate={{
          y: [0, -8, 0],
          rotate: [-7, -5.5, -7],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="lab-sheet-lines">
          <i />
          <i />
          <i />
          <i />
          <i />
        </div>
      </motion.div>

      <motion.div
        className="lab-sheet lab-sheet-mid"
        animate={{
          y: [0, 7, 0],
          rotate: [5, 3.5, 5],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="lab-mid-sidebar">
          <i />
          <i />
          <i />
          <i />
        </div>

        <div className="lab-mid-content">
          <div className="lab-mid-hero" />

          <div className="lab-mid-row">
            <i />
            <i />
            <i />
          </div>
        </div>
      </motion.div>

      <motion.div
        className="lab-browser"
        animate={{
          y: [0, -11, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="lab-browser-top">
          <div className="lab-dots">
            <i />
            <i />
            <i />
          </div>

          <div className="lab-address" />

          <div className="lab-browser-control" />
        </div>

        <div className="lab-browser-body">

          <div className="lab-browser-nav">
            <div className="lab-logo-shape" />

            <div className="lab-nav-lines">
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="lab-browser-hero">

            <div className="lab-copy">
              <motion.div
                className="lab-copy-line lab-copy-line-one"
                animate={{
                  width: ["76%", "88%", "76%"],
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <div className="lab-copy-line lab-copy-line-two" />
              <div className="lab-copy-line lab-copy-line-three" />

              <div className="lab-small-lines">
                <i />
                <i />
                <i />
              </div>

              <div className="lab-buttons">
                <i />
                <i />
              </div>
            </div>

            <div className="lab-visual-block">

              <motion.div
                className="lab-blue-panel"
                animate={{
                  rotate: [-4, -1, -4],
                  y: [0, -7, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              <motion.div
                className="lab-glass-panel"
                animate={{
                  rotate: [7, 4, 7],
                  y: [0, 9, 0],
                }}
                transition={{
                  duration: 7,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                <span />
                <span />
                <span />
              </motion.div>

            </div>
          </div>

          <div className="lab-browser-cards">
            <div>
              <i />
              <span />
              <span />
            </div>

            <div>
              <i />
              <span />
              <span />
            </div>

            <div>
              <i />
              <span />
              <span />
            </div>
          </div>

        </div>

        <motion.div
          className="lab-scan"
          animate={{
            x: ["-120%", "520%"],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            repeatDelay: 2,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      <motion.div
        className="lab-floating-tile lab-floating-left"
        animate={{
          y: [0, -13, 0],
          rotate: [-5, -2, -5],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <i />
        <i />
        <i />
      </motion.div>

      <motion.div
        className="lab-floating-tile lab-floating-right"
        animate={{
          y: [0, 11, 0],
          rotate: [5, 2, 5],
        }}
        transition={{
          duration: 5.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <span />
        <span />
        <span />
      </motion.div>

      <div className="lab-floor" />

    </div>
  );
}
