import InteractiveHand from './InteractiveHand';

interface HeroProps {
  onSectionClick: (sectionId: string) => void;
}

function Hero({ onSectionClick }: HeroProps) {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <InteractiveHand onSectionClick={onSectionClick} />
    </section>
  );
}

export default Hero;
