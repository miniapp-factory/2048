"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Share } from "@/components/share";
import { url } from "@/lib/metadata";

const GRID_SIZE = 4;
const TILE_VALUES = [2, 4];
const TILE_PROBABILITIES = [0.9, 0.1];

function getRandomTile() {
  const rand = Math.random();
  return rand < TILE_PROBABILITIES[0] ? TILE_VALUES[0] : TILE_VALUES[1];
}

function cloneGrid(grid: number[][]) {
  return grid.map(row => [...row]);
}

export function Game2048() {
  const [grid, setGrid] = useState<number[][]>(Array.from({ length: GRID_SIZE }, () => Array(GRID_SIZE).fill(0)));
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);

  const addRandomTile = useCallback(() => {
    const empty: [number, number][] = [];
    grid.forEach((row, r) => row.forEach((cell, c) => {
      if (cell === 0) empty.push([r, c]);
    }));
    if (empty.length === 0) return;
    const [r, c] = empty[Math.floor(Math.random() * empty.length)];
    const newGrid = cloneGrid(grid);
    newGrid[r][c] = getRandomTile();
    setGrid(newGrid);
  }, [grid]);

  const move = useCallback((dir: "up" | "down" | "left" | "right") => {
    if (gameOver) return;
    const rotate = (g: number[][], times: number) => {
      let res = g;
      for (let i = 0; i < times; i++) {
        res = res[0].map((_, idx) => res.map(row => row[idx]).reverse());
      }
      return res;
    };
    const dirMap: Record<string, number> = { up: 0, right: 1, down: 2, left: 3 };
    const times = dirMap[dir];
    let newGrid = rotate(grid, times);
    let moved = false;
    let newScore = score;

    for (let r = 0; r < GRID_SIZE; r++) {
      const row = newGrid[r].filter(v => v !== 0);
      for (let i = 0; i < row.length - 1; i++) {
        if (row[i] === row[i + 1]) {
          row[i] *= 2;
          newScore += row[i];
          row[i + 1] = 0;
          i++; // skip next
        }
      }
      const merged = row.filter(v => v !== 0);
      while (merged.length < GRID_SIZE) merged.push(0);
      newGrid[r] = merged;
    }

    const rotatedBack = rotate(newGrid, (4 - times) % 4);
    if (JSON.stringify(rotatedBack) !== JSON.stringify(grid)) {
      moved = true;
      setGrid(rotatedBack);
      setScore(newScore);
    }

    if (moved) {
      addRandomTile();
      // check win
      if (rotatedBack.flat().includes(2048)) setGameWon(true);
      // check game over
      const hasEmpty = rotatedBack.flat().some(v => v === 0);
      const canMerge = rotatedBack.some((row, r) =>
        row.some((cell, c) => {
          if (cell === 0) return false;
          return (
            (c < GRID_SIZE - 1 && cell === row[c + 1]) ||
            (r < GRID_SIZE - 1 && cell === rotatedBack[r + 1][c])
          );
        })
      );
      if (!hasEmpty && !canMerge) setGameOver(true);
    }
  }, [grid, score, gameOver, addRandomTile]);

  useEffect(() => {
    // start with two tiles
    addRandomTile();
    addRandomTile();
  }, []);

  const handleKey = useCallback((e: KeyboardEvent) => {
    switch (e.key) {
      case "ArrowUp":
        move("up");
        break;
      case "ArrowDown":
        move("down");
        break;
      case "ArrowLeft":
        move("left");
        break;
      case "ArrowRight":
        move("right");
        break;
    }
  }, [move]);

  useEffect(() => {
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [handleKey]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="grid grid-cols-4 gap-2">
        {grid.flat().map((val, idx) => (
          <div
            key={idx}
            className={`w-16 h-16 flex items-center justify-center rounded-md text-2xl font-bold ${
              val === 0
                ? "bg-gray-200"
                : val <= 4
                ? "bg-yellow-200"
                : val <= 8
                ? "bg-yellow-300"
                : val <= 16
                ? "bg-yellow-400"
                : val <= 32
                ? "bg-yellow-500"
                : val <= 64
                ? "bg-yellow-600"
                : "bg-yellow-700"
            }`}
          >
            {val !== 0 ? val : null}
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <Button onClick={() => move("up")}>↑</Button>
        <Button onClick={() => move("left")}>←</Button>
        <Button onClick={() => move("right")}>→</Button>
        <Button onClick={() => move("down")}>↓</Button>
      </div>
      <div className="text-xl">Score: {score}</div>
      {gameWon && <div className="text-green-600 font-bold">You reached 2048!</div>}
      {gameOver && <div className="text-red-600 font-bold">Game Over</div>}
      {(gameWon || gameOver) && (
        <Share text={`I scored ${score} in 2048! ${url}`} />
      )}
    </div>
  );
}
>>>>>>> SEARCH
````

mini-app/public/logo.png.todo
````text
<<<<<<< SEARCH
