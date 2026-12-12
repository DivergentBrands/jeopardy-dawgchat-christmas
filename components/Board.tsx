import { Category } from "@/lib/gameData";
import BowIcon from "./BowIcon";

interface BoardProps {
  categories: Category[];
  usedClues: Set<string>;
  onPickClue: (categoryIndex: number, clueIndex: number) => void;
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
        <button
          onClick={onHowToPlay}
          className="bg-deep-green hover:bg-deep-green-dark transition-colors text-white font-sans font-bold text-sm sm:text-base rounded-full px-5 sm:px-6 py-2.5 sm:py-3 shadow-sm whitespace-nowrap"
        >
          How to play
        </button>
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
                  disabled={used}
                  onClick={() => onPickClue(categoryIndex, clueIndex)}
                  className={`rounded-xl py-3 sm:py-4 font-serif font-extrabold text-xl sm:text-2xl md:text-3xl transition-opacity ${
                    used
                      ? "bg-cream/40 text-maroon/30 cursor-default"
                      : "bg-cream text-maroon hover:bg-cream/80 cursor-pointer"
                  }`}
                >
                  {clue.value}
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
