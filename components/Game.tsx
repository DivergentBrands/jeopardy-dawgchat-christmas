"use client";

import { useState } from "react";
import { categories, finalJeopardy } from "@/lib/gameData";
import StartScreen from "./StartScreen";
import Board from "./Board";
import HowToPlay from "./HowToPlay";
import CluePanel from "./CluePanel";

type View =
  | { screen: "start" }
  | { screen: "board" }
  | { screen: "howToPlay" }
  | { screen: "clue"; categoryIndex: number; clueIndex: number }
  | { screen: "finalJeopardy" };

export default function Game() {
  const [view, setView] = useState<View>({ screen: "start" });
  const [usedClues, setUsedClues] = useState<Set<string>>(new Set());

  function goToBoard() {
    setView({ screen: "board" });
  }

  function pickClue(categoryIndex: number, clueIndex: number) {
    const key = `${categoryIndex}-${clueIndex}`;
    setUsedClues((prev) => {
      const next = new Set(prev);
      next.add(key);
      return next;
    });
    setView({ screen: "clue", categoryIndex, clueIndex });
  }

  if (view.screen === "start") {
    return <StartScreen onStart={goToBoard} />;
  }

  if (view.screen === "howToPlay") {
    return <HowToPlay onBack={goToBoard} />;
  }

  if (view.screen === "finalJeopardy") {
    return (
      <CluePanel
        key="final-jeopardy"
        categoryName="Final Jeopardy"
        color="maroon"
        question={finalJeopardy.question}
        answer={finalJeopardy.answer}
        onBack={goToBoard}
        isFinal
      />
    );
  }

  if (view.screen === "clue") {
    const category = categories[view.categoryIndex];
    const clue = category.clues[view.clueIndex];
    return (
      <CluePanel
        key={`${view.categoryIndex}-${view.clueIndex}`}
        categoryName={category.name}
        color={category.color}
        question={clue.question}
        answer={clue.answer}
        pointValue={clue.value}
        onBack={goToBoard}
      />
    );
  }

  return (
    <Board
      categories={categories}
      usedClues={usedClues}
      onPickClue={pickClue}
      onHome={() => setView({ screen: "start" })}
      onHowToPlay={() => setView({ screen: "howToPlay" })}
      onFinalJeopardy={() => setView({ screen: "finalJeopardy" })}
    />
  );
}
