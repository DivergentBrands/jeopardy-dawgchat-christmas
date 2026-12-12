import BowIcon from "./BowIcon";

interface HowToPlayProps {
  onBack: () => void;
}

export default function HowToPlay({ onBack }: HowToPlayProps) {
  return (
    <div className="min-h-screen w-full bg-blush flex flex-col items-center justify-center px-8 py-16 text-center">
      <BowIcon className="w-12 h-12 mb-5" color="#8B1E3F" />
      <h1 className="font-serif font-extrabold text-maroon text-5xl sm:text-6xl mb-10">
        How to play
      </h1>
      <p className="font-serif text-maroon text-xl sm:text-2xl max-w-2xl mb-16">
        Guess the right answer and don&rsquo;t get in your feels :)
      </p>
      <button
        onClick={onBack}
        className="bg-maroon hover:bg-maroon-dark transition-colors text-white font-sans font-bold text-lg rounded-full px-10 py-4 shadow-sm"
      >
        Back to board
      </button>
    </div>
  );
}
