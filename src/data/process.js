import {
  Search,
  Palette,
  Code2,
  FlaskConical,
  Rocket,
} from "lucide-react";

export const processSteps = [
  {
    number: "01",
    title: "Discover",
    label: "Understand",
    phase: "Foundation",
    description:
      "We understand the business, users, goals and constraints before deciding what should be built.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    label: "Shape",
    phase: "Experience",
    description:
      "Strategy becomes clear user journeys, interface systems and visual decisions built around usability and brand.",
    icon: Palette,
  },
  {
    number: "03",
    title: "Develop",
    label: "Build",
    phase: "Engineering",
    description:
      "Approved experiences become responsive, maintainable and production-ready digital products.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Test",
    label: "Refine",
    phase: "Quality",
    description:
      "We test important flows, responsive behaviour and product quality before the experience reaches real users.",
    icon: FlaskConical,
  },
  {
    number: "05",
    title: "Launch",
    label: "Ship",
    phase: "Release",
    description:
      "The product is prepared for release with a clear handoff and a foundation that can continue evolving after launch.",
    icon: Rocket,
  },
];
