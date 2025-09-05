"use client";

import { useEffect, useMemo, useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

type Cell = "X" | "O" | null;
type Board = Cell[]; // length 9
type Scores = { X: number; O: number; ties: number };

const emptyBoard: Board = Array(9).fill(null);

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

function calculateWinner(board: Board): {
  winner: Cell;
  line: number[] | null;
} {
  for (const [a, b, c] of winningLines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
}

export default function Game() {
  // board & turn state
  const [board, setBoard] = useState<Board>(emptyBoard.slice());
  const [xIsNext, setXIsNext] = useState(true);

  // score state
  const [scores, setScores] = useState<Scores>({ X: 0, O: 0, ties: 0 });

  // prevent double scoring
  const scoredRef = useRef(false);

  // winner or tie
  const { winner, line: winningLine } = useMemo(
    () => calculateWinner(board),
    [board]
  );
  const isBoardFull = useMemo(() => board.every(Boolean), [board]);

  // load saved scores
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ttt-scores");
      if (raw) setScores(JSON.parse(raw));
    } catch {}
  }, []);

  // save new scores
  useEffect(() => {
    try {
      localStorage.setItem("ttt-scores", JSON.stringify(scores));
    } catch {}
  }, [scores]);

  // handle move
  function handleClick(index: number) {
    if (winner || board[index]) return; // ignore if finished or occupied

    const nextBoard = board.slice();
    nextBoard[index] = xIsNext ? "X" : "O";
    setBoard(nextBoard);
    setXIsNext(!xIsNext);
  }

  // start a new round
  function newRound() {
    const nextStartsX = winner ? winner === "O" : !xIsNext; // alternate starting player
    setBoard(emptyBoard);
    setXIsNext(nextStartsX);
    scoredRef.current = false; // allow scoring again next round
  }

  // reset everything (board & scores)
  function resetAll() {
    setBoard(emptyBoard);
    setXIsNext(true);
    setScores({ X: 0, O: 0, ties: 0 });
    scoredRef.current = false;
  }

  // manages the scoring for the game
  useEffect(() => {
    if ((winner || isBoardFull) && !scoredRef.current) {
      if (winner) {
        setScores((s) => ({ ...s, [winner]: s[winner] + 1 }));
      } else if (!winner && isBoardFull) {
        setScores((s) => ({ ...s, ties: s.ties + 1 }));
      }
      scoredRef.current = true;
    }
    if (!winner && !isBoardFull) {
      scoredRef.current = false;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [winner, isBoardFull]);

  const status = winner
    ? `Winner: ${winner}`
    : isBoardFull
    ? "Tie game"
    : `Next Player: ${xIsNext ? "X" : "O"}`;

  return (
    <Card className="max-w-md mx-auto mt-8 p-8 bg-blue-100">
      <CardContent className="flex flex-col items-center gap-6">
        <CardHeader className="w-full">
          <CardTitle className="text-3xl font-bold">Tic-Tac-Toe</CardTitle>
        </CardHeader>
        <div className="h-px bg-blue-200 w-full rounded-full"></div>
        {/* BOARD */}
        <div className="grid grid-cols-3 gap-2">
          {board.map((cell, i) => {
            const isWinningSquare = !!winningLine && winningLine.includes(i);

            const textColorClass = isWinningSquare
              ? winner === "X"
                ? "text-red-600"
                : "text-blue-600"
              : "text-yellow-500";

            return (
              <button
                key={i}
                onClick={() => handleClick(i)}
                className={`${textColorClass} bg-gray-50 h-16 w-16 border flex items-center justify-center text-4xl font-bold cursor-pointer hover:shadow-md transition-shadow`}
              >
                {cell}
              </button>
            );
          })}
        </div>
        <div className="h-px bg-blue-200 w-full rounded-full"></div>
        <div className="w-full flex flex-col items-center gap-1">
          {/* Status */}
          <p
            className={`mb-2 text-2xl ${
              winner === "X"
                ? "text-red-600 font-bold"
                : winner === "O"
                ? "text-blue-600 font-bold"
                : !winner && isBoardFull
                ? "text-yellow-500 font-bold"
                : "text-black"
            }`}
          >
            {status}
          </p>
          <div className="w-full flex justify-between">
            <span className="font-bold">X:</span>{" "}
            <span className="text-orange-400">{scores.X}</span>
            <span className="font-bold">O:</span>{" "}
            <span className="text-orange-400">{scores.O}</span>
            <span className="font-bold">Ties:</span>
            <span className="text-orange-400">{scores.ties}</span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex rounded-lg overflow-hidden border border-blue-950">
          <Button
            variant="default"
            className="cursor-pointer rounded-none flex-1 px-4 py-2 bg-blue-950 text-white hover:bg-blue-900 transition-colors"
            onClick={newRound}
          >
            New Round
          </Button>
          <Button
            variant="default"
            className="cursor-pointer rounded-none flex-1 px-4 py-2 bg-blue-950 text-white hover:bg-blue-900 transition-colors"
            onClick={resetAll}
          >
            Reset Scores
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
