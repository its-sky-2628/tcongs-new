import {
  AnimatePresence,
  motion,
} from "framer-motion";

import { Plus } from "lucide-react";

export default function FaqItem({
  item,
  index,
  open,
  onToggle,
}) {
  return (
    <article
      className="
        border-t
        border-black/10
      "
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="
          grid
          w-full
          grid-cols-[45px_1fr_auto]
          items-center
          gap-4
          py-7
          text-left
          md:grid-cols-[90px_1fr_auto]
          md:py-9
        "
      >
        <span
          className="
            text-[10px]
            font-black
            tracking-[0.15em]
            text-black/30
          "
        >
          0{index + 1}
        </span>

        <span
          className="
            pr-4
            text-xl
            font-bold
            leading-tight
            tracking-[-0.035em]
            md:text-2xl
          "
        >
          {item.question}
        </span>

        <span
          className="
            flex h-11 w-11
            shrink-0
            items-center
            justify-center
            rounded-full
            border
            border-black/10
          "
        >
          <Plus
            size={17}
            className={`
              transition-transform
              duration-300
              ${
                open
                  ? "rotate-45"
                  : ""
              }
            `}
          />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{
              height: 0,
              opacity: 0,
            }}
            animate={{
              height: "auto",
              opacity: 1,
            }}
            exit={{
              height: 0,
              opacity: 0,
            }}
            transition={{
              duration: 0.35,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="overflow-hidden"
          >
            <div
              className="
                grid
                grid-cols-[45px_1fr]
                gap-4
                pb-8
                md:grid-cols-[90px_1fr]
                md:pb-10
              "
            >
              <span />

              <p
                className="
                  max-w-[700px]
                  pr-8
                  text-sm
                  leading-7
                  text-black/50
                  md:text-base
                "
              >
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}
