import Container from "../../ui/Container";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";
import ScrollIndicator from "./ScrollIndicator";

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      <Container>
        <div className="flex min-h-screen flex-col items-center justify-between gap-16 py-28 lg:flex-row">
          <HeroContent />
          <HeroImage />
        </div>
      </Container>

      <ScrollIndicator />
    </section>
  );
}

export default Hero;