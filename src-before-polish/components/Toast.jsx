import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  Check,
  X,
} from "lucide-react";

export default function Toast({
  show,
  message,
  onClose,
}) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
            scale: 0.95,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.95,
          }}
          className="
            fixed
            bottom-24
            left-1/2
            z-[9999]
            flex
            -translate-x-1/2
            items-center
            gap-4
            rounded-full
            border
            border-white/10
            bg-[#111111]/95
            px-5
            py-3
            shadow-2xl
            backdrop-blur-xl
            md:bottom-8
          "
        >
          <span
            className="
              flex h-7 w-7
              items-center
              justify-center
              rounded-full
              bg-[#2563EB]
              text-black
            "
          >
            <Check size={13} />
          </span>

          <span
            className="
              whitespace-nowrap
              text-sm
              font-semibold
              text-white/80
            "
          >
            {message}
          </span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close notification"
            className="
              text-white/30
              transition
              hover:text-white
            "
          >
            <X size={15} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
