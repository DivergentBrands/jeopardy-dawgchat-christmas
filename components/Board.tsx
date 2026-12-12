import { Category } from "@/lib/gameData";
import BowIcon from "./BowIcon";

interface BoardProps {
  categories: Category[];
  usedClues: Set<string>;
  onPickClue: (categoryIndex: number, clueIndex: number) => void;
  onHome: () => void;
  onHowToPlay: () => void;
  onFinalJeopardy: () => void;
}

const headerBg: Record<string, string> = {
  maroon: "bg-maroon",
  green: "bg-deep-green",
};

export default function Board({
  categories,
  usedClues,
  onPickClue,
  onHome,
  onHowToPlay,
  onFinalJeopardy,
}: BoardProps) {
  return (
    <div className="min-h-screen w-full bg-blush px-4 sm:px-8 md:px-12 py-8 sm:py-10">
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <div className="flex items-center gap-4">
          <h1 className="font-serif font-extrabold text-maroon text-4xl sm:text-5xl md:text-6xl">
            Pick a clue
          </h1>
          <BowIcon className="w-8 h-8 sm:w-10 sm:h-10 hidden sm:block" color="#8B1E3F" />
        </div>
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={onHome}
            aria-label="Back to home"
            className="border border-maroon/30 text-maroon/70 hover:bg-maroon/10 transition-colors font-sans font-bold text-sm sm:text-base rounded-full px-4 sm:px-5 py-2.5 sm:py-3 whitespace-nowrap"
          >
            Home
          </button>
          <button
            onClick={onHowToPlay}
            className="bg-deep-green hover:bg-deep-green-dark transition-colors text-white font-sans font-bold text-sm sm:text-base rounded-full px-5 sm:px-6 py-2.5 sm:py-3 shadow-sm whitespace-nowrap"
          >
            How to play
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 sm:gap-4">
        {categories.map((category, categoryIndex) => (
          <div key={category.name} className="flex flex-col gap-3 sm:gap-4">
            <div
              className={`${headerBg[category.color]} rounded-xl px-3 py-3 sm:py-4 text-center`}
            >
              <span className="font-serif font-extrabold text-cream text-lg sm:text-xl md:text-2xl">
                {category.name}
              </span>
            </div>
            {category.clues.map((clue, clueIndex) => {
              const key = `${categoryIndex}-${clueIndex}`;
              const used = usedClues.has(key);
              return (
                <button
                  key={key}
                  onClick={() => onPickClue(categoryIndex, clueIndex)}
                  className="relative bg-cream text-maroon hover:bg-cream/80 cursor-pointer rounded-xl py-3 sm:py-4 font-serif font-extrabold text-xl sm:text-2xl md:text-3xl transition-colors"
                >
                  {clue.value}
                  {used && (
                    <span
                      className="absolute -top-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-red-600 text-white text-sm sm:text-base font-sans font-extrabold flex items-center justify-center shadow pointer-events-none"
                      aria-hidden="true"
                    >
                      &#10005;
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-8 sm:mt-10">
        <p className="font-serif text-maroon/80 text-sm sm:text-base">
          Host keeps score and tracks used clues.
        </p>
        <button
          onClick={onFinalJeopardy}
          className="bg-maroon hover:bg-maroon-dark transition-colors text-white font-sans font-bold text-sm sm:text-base rounded-full px-5 sm:px-6 py-2.5 sm:py-3 shadow-sm whitespace-nowrap"
        >
          Final Jeopardy
        </button>
      </div>
    </div>
  );
}
