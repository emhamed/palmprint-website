import { useState } from 'react';
import Sparkles from './Sparkles';

interface InteractiveHandProps {
  onSectionClick: (sectionId: string) => void;
}

function InteractiveHand({ onSectionClick }: InteractiveHandProps) {
  const [hoveredPart, setHoveredPart] = useState<string | null>(null);
  const [clickedPart, setClickedPart] = useState<string | null>(null);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      onSectionClick(sectionId);
    }
  };

  const handParts = {
    thumb: { section: 'home', label: 'Home', color: '#FACC15', position: { x: 50, y: 50 } },
    index: { section: 'about', label: 'About', color: '#FACC15', position: { x: 25, y: 15 } },
    middle: { section: 'contact', label: 'Contact', color: '#FACC15', position: { x: 50, y: 10 } },
    ring: { section: 'impact', label: 'Impact', color: '#FACC15', position: { x: 75, y: 15 } },
    pinky: { section: 'team', label: 'Team', color: '#FACC15', position: { x: 90, y: 20 } },
    palmGreen: { section: 'about', label: 'About', color: '#22C55E', position: { x: 30, y: 45 } },
    palmOrange: { section: 'impact', label: 'Impact', color: '#F97316', position: { x: 70, y: 45 } },
    palmRed: { section: 'team', label: 'Team', color: '#DC2626', position: { x: 50, y: 65 } },
    palmTree: { section: 'home', label: 'Home', color: '#FFFFFF', position: { x: 50, y: 60 } }
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center min-h-screen bg-gradient-to-b from-stone-800 via-stone-700 to-stone-600 overflow-hidden">
      {/* Sparkles Background */}
      <Sparkles
        id="sparkles-background"
        className="absolute inset-0 z-0"
        background="transparent"
        particleSize={2}
        minSize={1}
        maxSize={3}
        speed={1.5}
        particleColor="#FACC15"
        particleDensity={150}
      />
      <div className="relative w-full max-w-4xl px-4 z-10">
        <div className="text-center mb-8">
          <h1 className="text-6xl sm:text-7xl md:text-8xl text-yellow-400 mb-4" style={{ fontFamily: 'Georgia, serif' }}>
            PalmPrint
          </h1>
          <div className="w-24 h-1 bg-yellow-400 mx-auto mb-6"></div>
          <p className="text-xl sm:text-2xl md:text-3xl text-white mb-4 leading-relaxed">
            A youth-led venture transforming palm waste<br />into sustainable architecture.
          </p>
        </div>

        {/* Handprint Image with Interactive Overlays */}
        <div className="relative w-full max-w-2xl mx-auto">
          <div className="relative overflow-visible">
            <img
              src="/1757413473597.jpeg"
              alt="PalmPrint Hand"
              className={`w-full h-auto transition-transform duration-300 ${
                hoveredPart || clickedPart ? 'scale-105' : 'scale-100'
              }`}
              style={{ filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3))' }}
            />
          
          {/* Interactive Clickable Areas - Fingers */}
          {/* Thumb */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'thumb' || clickedPart === 'thumb' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '45%',
              left: '15%',
              width: '12%',
              height: '15%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.thumb.section);
              setClickedPart('thumb');
            }}
            onMouseEnter={() => setHoveredPart('thumb')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'thumb') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'thumb' || clickedPart === 'thumb' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 text-sm md:text-base">{handParts.thumb.label}</span>
              </div>
            </div>
          </div>

          {/* Index Finger */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'index' || clickedPart === 'index' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '10%',
              left: '20%',
              width: '8%',
              height: '25%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.index.section);
              setClickedPart('index');
            }}
            onMouseEnter={() => setHoveredPart('index')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'index') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'index' || clickedPart === 'index' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.index.label}</span>
              </div>
            </div>
          </div>

          {/* Middle Finger */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'middle' || clickedPart === 'middle' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '5%',
              left: '45%',
              width: '10%',
              height: '30%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.middle.section);
              setClickedPart('middle');
            }}
            onMouseEnter={() => setHoveredPart('middle')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'middle') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'middle' || clickedPart === 'middle' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.middle.label}</span>
              </div>
            </div>
          </div>

          {/* Ring Finger */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'ring' || clickedPart === 'ring' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '10%',
              left: '70%',
              width: '8%',
              height: '25%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.ring.section);
              setClickedPart('ring');
            }}
            onMouseEnter={() => setHoveredPart('ring')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'ring') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'ring' || clickedPart === 'ring' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.ring.label}</span>
              </div>
            </div>
          </div>

          {/* Pinky Finger */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'pinky' || clickedPart === 'pinky' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '15%',
              left: '82%',
              width: '6%',
              height: '20%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.pinky.section);
              setClickedPart('pinky');
            }}
            onMouseEnter={() => setHoveredPart('pinky')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'pinky') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'pinky' || clickedPart === 'pinky' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.pinky.label}</span>
              </div>
            </div>
          </div>

          {/* Palm Sections */}
          {/* Green Palm Section */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'palmGreen' || clickedPart === 'palmGreen' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '35%',
              left: '25%',
              width: '20%',
              height: '15%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.palmGreen.section);
              setClickedPart('palmGreen');
            }}
            onMouseEnter={() => setHoveredPart('palmGreen')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'palmGreen') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'palmGreen' || clickedPart === 'palmGreen' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.palmGreen.label}</span>
              </div>
            </div>
          </div>

          {/* Orange Palm Section */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'palmOrange' || clickedPart === 'palmOrange' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '35%',
              left: '65%',
              width: '20%',
              height: '15%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.palmOrange.section);
              setClickedPart('palmOrange');
            }}
            onMouseEnter={() => setHoveredPart('palmOrange')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'palmOrange') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'palmOrange' || clickedPart === 'palmOrange' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.palmOrange.label}</span>
              </div>
            </div>
          </div>

          {/* Red/Orange Palm Section */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'palmRed' || clickedPart === 'palmRed' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '50%',
              left: '40%',
              width: '25%',
              height: '20%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.palmRed.section);
              setClickedPart('palmRed');
            }}
            onMouseEnter={() => setHoveredPart('palmRed')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'palmRed') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'palmRed' || clickedPart === 'palmRed' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.palmRed.label}</span>
              </div>
            </div>
          </div>

          {/* Palm Tree (Center) */}
          <div
            className={`absolute cursor-pointer transition-transform duration-300 ${
              hoveredPart === 'palmTree' || clickedPart === 'palmTree' ? 'scale-110' : 'scale-100'
            }`}
            style={{
              top: '55%',
              left: '45%',
              width: '12%',
              height: '12%',
              zIndex: 20
            }}
            onClick={() => {
              scrollToSection(handParts.palmTree.section);
              setClickedPart('palmTree');
            }}
            onMouseEnter={() => setHoveredPart('palmTree')}
            onMouseLeave={() => {
              setHoveredPart(null);
              if (clickedPart === 'palmTree') setClickedPart(null);
            }}
          >
            <div
              className={`absolute -top-12 left-1/2 transform -translate-x-1/2 transition-all duration-300 ${
                hoveredPart === 'palmTree' || clickedPart === 'palmTree' ? 'scale-125 opacity-100' : 'opacity-90'
              }`}
            >
              <div className="bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg">
                <span className="text-stone-800 font-bold text-sm md:text-base">{handParts.palmTree.label}</span>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="text-center mt-8">
          <p className="text-stone-200 text-sm md:text-base">
            Click on any part of the hand to explore our project
          </p>
        </div>
      </div>
    </div>
  );
}

export default InteractiveHand;

