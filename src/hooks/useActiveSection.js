import {
  useEffect,
  useState,
} from "react";

export default function useActiveSection(
  ids = []
) {
  const [activeSection, setActiveSection] =
    useState("");

  useEffect(() => {
    const elements = ids
      .map((id) =>
        document.getElementById(id)
      )
      .filter(Boolean);

    if (!elements.length) return;

    const observer =
      new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter(
              (entry) =>
                entry.isIntersecting
            )
            .sort(
              (a, b) =>
                b.intersectionRatio -
                a.intersectionRatio
            );

          if (visible.length) {
            setActiveSection(
              visible[0].target.id
            );
          }
        },
        {
          rootMargin:
            "-25% 0px -60% 0px",

          threshold: [
            0,
            0.1,
            0.25,
            0.5,
          ],
        }
      );

    elements.forEach((element) =>
      observer.observe(element)
    );

    return () =>
      observer.disconnect();
  }, [ids.join("|")]);

  return activeSection;
}
