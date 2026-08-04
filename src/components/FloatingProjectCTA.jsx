import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";

export default function FloatingProjectCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const contact = document.querySelector("#contact");

      const contactTop =
        contact?.getBoundingClientRect().top ?? Infinity;

      const passedHero = window.scrollY > 700;
      const nearContact =
        contactTop < window.innerHeight * 0.85;

      setVisible(passedHero && !nearContact);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <a
      href="#contact"
      aria-label="Start a project"
      className={`v3-floating-cta ${
        visible ? "visible" : ""
      }`}
    >
      <span>
        START A
        <br />
        PROJECT
      </span>

      <ArrowUpRight size={20} />
    </a>
  );
}
