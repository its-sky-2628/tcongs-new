import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";

export default function PageLoader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          exit={{
            y: "-100%",
          }}
          transition={{
            duration: 0.8,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
            fixed inset-0
            z-[99999]
            flex
            items-center
            justify-center
            overflow-hidden
            bg-[#111111]
            text-white
          "
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className="text-center"
          >
            <p
              className="
                text-[clamp(3rem,8vw,7rem)]
                font-black
                leading-none
                tracking-[-0.08em]
              "
            >
              TCONGS
              <span className="text-[#2563EB]">
                .
              </span>
            </p>

            <div
              className="
                mx-auto
                mt-6
                h-px
                w-40
                overflow-hidden
                bg-white/10
              "
            >
              <motion.div
                initial={{
                  x: "-100%",
                }}
                animate={{
                  x: "0%",
                }}
                transition={{
                  duration: 1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="
                  h-full
                  w-full
                  bg-[#2563EB]
                "
              />
            </div>

            <p
              className="
                mt-4
                text-[9px]
                font-bold
                uppercase
                tracking-[0.2em]
                text-white/30
              "
            >
              Digital Product Studio
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
