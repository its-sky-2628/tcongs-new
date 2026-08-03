import {
  useEffect,
  useState,
} from "react";

import { motion } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({
    x: -100,
    y: -100,
  });

  const [hovering, setHovering] =
    useState(false);

  const [enabled, setEnabled] =
    useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      "(pointer: fine) and (min-width: 1024px)"
    );

    const updateEnabled = () => {
      setEnabled(media.matches);
    };

    updateEnabled();

    media.addEventListener(
      "change",
      updateEnabled
    );

    return () =>
      media.removeEventListener(
        "change",
        updateEnabled
      );
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event) => {
      setPosition({
        x: event.clientX,
        y: event.clientY,
      });
    };

    const handleOver = (event) => {
      const target = event.target.closest(
        "a, button, .cursor-hover"
      );

      setHovering(Boolean(target));
    };

    window.addEventListener(
      "mousemove",
      handleMove
    );

    document.addEventListener(
      "mouseover",
      handleOver
    );

    return () => {
      window.removeEventListener(
        "mousemove",
        handleMove
      );

      document.removeEventListener(
        "mouseover",
        handleOver
      );
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <motion.div
      animate={{
        x: position.x,
        y: position.y,
        width: hovering ? 44 : 12,
        height: hovering ? 44 : 12,
      }}
      transition={{
        x: {
          type: "spring",
          stiffness: 800,
          damping: 50,
          mass: 0.1,
        },
        y: {
          type: "spring",
          stiffness: 800,
          damping: 50,
          mass: 0.1,
        },
        width: {
          duration: 0.2,
        },
        height: {
          duration: 0.2,
        },
      }}
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-[99998]
        -translate-x-1/2
        -translate-y-1/2
        rounded-full
        bg-[#2563EB]
        mix-blend-difference
      "
    />
  );
}
