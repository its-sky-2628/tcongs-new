import Container from "../components/Container";
import SectionLabel from "../components/SectionLabel";

export default function ServicesPlaceholder() {
  return (
    <section
      id="services"
      className="
        flex min-h-[70vh]
        items-center
        bg-[#111111]
        text-white
      "
    >
      <Container>
        <SectionLabel light>
          Services
        </SectionLabel>

        <h2
          className="
            section-title
            mt-7
            max-w-[1000px]
          "
        >
          DIGITAL SERVICES
          <br />

          <span className="text-white/20">
            BUILT FOR GROWTH.
          </span>
        </h2>

        <p className="mt-8 max-w-lg leading-7 text-white/45">
          Full service section arrives in the
          next build batch.
        </p>
      </Container>
    </section>
  );
}
