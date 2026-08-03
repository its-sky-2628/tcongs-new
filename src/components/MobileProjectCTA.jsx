import {
  useEffect,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  ArrowUpRight,
} from "lucide-react";

export default function MobileProjectCTA() {
  const [visible, setVisible] =
    useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const contact =
        document.getElementById(
          "contact"
        );

      if (!contact) {
        setVisible(
          window.scrollY > 600
        );

        return;
      }

      const rect =
        contact.getBoundingClientRect();

      const contactVisible =
        rect.top <
          window.innerHeight * 0.85 &&
        rect.bottom > 0;

      setVisible(
        window.scrollY > 600 &&
          !contactVisible
      );
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 40,
          }}
          className="
            fixed
            bottom-4
            left-4
            right-4
            z-[850]
            md:hidden
          "
        >
          <a
            href="#contact"
            className="
              flex
              items-center
              justify-between
              rounded-full
              bg-[#111111]
              py-2
              pl-6
              pr-2
              text-sm
              font-black
              text-white
              shadow-2xl
            "
          >
            Start a project

            <span
              className="
                flex h-11 w-11
                items-center
                justify-center
                rounded-full
                bg-[#315BEF]
                text-black
              "
            >
              <ArrowUpRight
                size={17}
              />
            </span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
