import { useRef } from "react";
import { motion } from "framer-motion";

export default function Magnetic({
  children,
  strength = 0.2,
  className = "",
}) {
  const ref = useRef(null);

  function handleMove(event) {
    const element = ref.current;

    if (!element) return;

    const rect =
      element.getBoundingClientRect();

    const x =
      event.clientX -
      rect.left -
      rect.width / 2;

    const y =
      event.clientY -
      rect.top -
      rect.height / 2;

    element.style.transform =
      `translate(${x * strength}px, ${y * strength}px)`;
  }

  function handleLeave() {
    const element = ref.current;

    if (!element) return;

    element.style.transform =
      "translate(0px, 0px)";
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`
        inline-flex
        transition-transform
        duration-300
        ease-out
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
