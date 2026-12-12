import BowIcon from "./BowIcon";

interface StartScreenProps {
  onStart: () => void;
}

export default function StartScreen({ onStart }: StartScreenProps) {
  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row">
      <div className="flex-1 bg-blush flex flex-col items-center justify-center px-8 py-16 text-center">
        <BowIcon className="w-16 h-16 mb-6" color="#8B1E3F" />
        <p className="font-sans font-extrabold text-deep-green tracking-widest text-sm sm:text-base mb-4">
          CHRISTMAS EDITION
        </p>
        <h1 className="font-serif font-extrabold text-maroon text-5xl sm:text-6xl md:text-7xl leading-[1.05] mb-10">
          Girls&rsquo; Night
          <br />
          Jeopardy
        </h1>
        <button
          onClick={onStart}
          className="bg-deep-green hover:bg-deep-green-dark transition-colors text-white font-sans font-bold text-lg sm:text-xl rounded-full px-10 py-4 shadow-sm"
        >
          Start game
        </button>
        <div className="w-full max-w-md border-t border-maroon/20 mt-14" />
      </div>
      <div className="flex-1 min-h-[280px] md:min-h-screen bg-gradient-to-br from-deep-green via-deep-green-dark to-maroon-dark relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center p-10">
          <p className="font-serif text-cream/70 text-xl sm:text-2xl text-center italic">
            (drop in your favorite party photo here)
          </p>
        </div>
      </div>
    </div>
  );
}
