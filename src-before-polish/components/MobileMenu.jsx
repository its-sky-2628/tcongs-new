import { useEffect } from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  ArrowUpRight,
  X,
} from "lucide-react";

import Logo from "./Logo";
import { navigation } from "../data/navigation";

export default function MobileMenu({
  open,
  onClose,
}) {
  useEffect(() => {
    if (!open) return;

    const previous =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previous;
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ y: "-100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-100%" }}
          transition={{
            duration: 0.55,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
            fixed inset-0
            z-[2000]
            bg-[#111111]
            text-white
          "
        >
          <div className="flex h-full flex-col px-6 py-7">
            <div className="flex items-center justify-between">
              <Logo light />

              <button
                type="button"
                onClick={onClose}
                aria-label="Close menu"
                className="
                  flex h-12 w-12
                  items-center justify-center
                  rounded-full
                  border border-white/15
                "
              >
                <X size={20} />
              </button>
            </div>

            <nav className="my-auto flex flex-col">
              {navigation.map(
                (item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={onClose}
                    initial={{
                      opacity: 0,
                      y: 35,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                    }}
                    transition={{
                      delay:
                        0.15 +
                        index * 0.07,
                    }}
                    className="
                      flex items-center
                      justify-between
                      border-b
                      border-white/10
                      py-5
                      text-[clamp(2.6rem,12vw,5rem)]
                      font-bold
                      leading-none
                      tracking-[-0.06em]
                    "
                  >
                    {item.label}

                    <ArrowUpRight
                      size={25}
                      className="text-[#2563EB]"
                    />
                  </motion.a>
                )
              )}
            </nav>

            <div className="flex items-end justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-xs uppercase tracking-[0.15em] text-white/35">
                  Have a project?
                </p>

                <a
                  href="#contact"
                  onClick={onClose}
                  className="mt-2 block text-lg font-bold"
                >
                  Let's build it.
                </a>
              </div>

              <span className="text-xs text-white/30">
                © TCONGS
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
