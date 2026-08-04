import heroImage from "../assets/image copy.png";

export default function HeroVisual() {
  return (
    <div className="hero-image-wrapper">
      <img
        src={heroImage}
        alt="Tcongs Hero"
        className="hero-image"
      />
    </div>
  );
}
