import InfiniteBlueMarquee from "./InfiniteBlueMarquee";

export default function HeroTicker() {
  return (
    <InfiniteBlueMarquee
      items={[
        "WEB DEVELOPMENT",
        "PRODUCT DESIGN",
        "MOBILE APPS",
        "E-COMMERCE",
        "UI / UX",
        "DIGITAL STRATEGY",
      ]}
    />
  );
}
