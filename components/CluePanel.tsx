"use client";

import { useState } from "react";
import { CategoryColor } from "@/lib/gameData";
import BowIcon from "./BowIcon";
import CategoryHeader from "./CategoryHeader";

interface CluePanelProps {
  categoryName: string;
  color: CategoryColor;
  question: string;
  answer: string;
  onBack: () => void;
  isFinal?: boolean;
  pointValue?: number;
}

const buttonBg: Record<CategoryColor, string> = {
  maroon: "bg-maroon hover:bg-maroon-dark",
  green: "bg-deep-green hover:bg-deep-green-dark",
};

const labelText: Record<CategoryColor, string> = {
  maroon: "text-maroon",
  green: "text-deep-green",
};

const bowColor: Record<CategoryColor, string> = {
  maroon: "#8B1E3F",
  green: "#2F4F3E",
};

export default function CluePanel({
  categoryName,
  color,
  question,
  answer,
  onBack,
  isFinal = false,
  pointValue,
}: CluePanelProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  const frontBadge = isFinal ? "MAKE A WAGER" : `${pointValue} POINTS`;
  const backBadge = isFinal ? "UPDATE SCORES" : `${pointValue} POINTS`;

  function handleBack() {
    setIsFlipped(false);
    onBack();
  }

  return (
    <div className="min-h-screen w-full bg-blush flex flex-col">
      <CategoryHeader name={categoryName} badge={isFlipped ? backBadge : frontBadge} color={color} />

      <div className="flex-1 flex flex-col px-4 sm:px-10 py-8 sm:py-10">
        <div className="flip-scene flex-1 w-full max-w-5xl mx-auto min-h-[45vh] sm:min-h-[50vh]">
          <div className={`flip-card ${isFlipped ? "is-flipped" : ""}`}>
            {/* Front: CLUE */}
            <div className="flip-face flip-face-front">
              <div className="bg-cream rounded-2xl flex-1 flex flex-col items-center justify-center px-8 sm:px-14 py-10 sm:py-14 text-center shadow-sm">
                <BowIcon className="w-10 h-10 sm:w-12 sm:h-12 mb-3" color={bowColor[color]} />
                <span
                  className={`font-sans font-extrabold tracking-widest text-sm sm:text-base mb-6 ${labelText[color]}`}
                >
                  CLUE
                </span>
                <p className="clue-text font-serif font-extrabold text-maroon-dark whitespace-pre-line">
                  {question}
                </p>
              </div>
            </div>

            {/* Back: ANSWER */}
            <div className="flip-face flip-face-back">
              <div className="bg-cream rounded-2xl flex-1 flex flex-col items-center justify-center px-8 sm:px-14 py-10 sm:py-14 text-center shadow-sm">
                <BowIcon className="w-10 h-10 sm:w-12 sm:h-12 mb-3" color={bowColor[color]} />
                <span
                  className={`font-sans font-extrabold tracking-widest text-sm sm:text-base mb-6 ${labelText[color]}`}
                >
                  ANSWER
                </span>
                <p className="answer-text font-serif font-extrabold text-maroon-dark whitespace-pre-line">
                  {answer}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mt-6 sm:mt-8 max-w-5xl mx-auto w-full">
          <button
            onClick={handleBack}
            className={`${buttonBg[color]} transition-colors text-white font-sans font-bold text-sm sm:text-base rounded-full px-6 sm:px-8 py-3 sm:py-3.5 shadow-sm`}
          >
            Back to board
          </button>
          {!isFlipped && (
            <button
              onClick={() => setIsFlipped(true)}
              className={`${buttonBg[color]} transition-colors text-white font-sans font-bold text-sm sm:text-base rounded-full px-6 sm:px-8 py-3 sm:py-3.5 shadow-sm`}
            >
              Reveal answer
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
