"use client";
import { useState, useEffect } from "react";
import { RotateCcw } from "lucide-react";
import styles from "./Games.module.css";

const positions = Array.from({ length: 9 }, (_, i) => i);
const lines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
function result(cells: string[]) {
  for (const [a, b, c] of lines) {
    const value = cells[a];
    if (value && value !== "–" && value === cells[b] && value === cells[c])
      return value;
  }
  return cells.every(Boolean) ? "–" : "";
}
function SuperGrid() {
  const [cells, setCells] = useState<string[]>(Array(81).fill(""));
  const [forced, force] = useState<number | null>(null);
  const [chosen, choose] = useState(4);
  const [turn, setTurn] = useState("X");
  const boards = positions.map((i) => cells.slice(9 * i, 9 * i + 9));
  const wins = boards.map(result);
  const end = result(wins);
  function play(i: number) {
    const next = [...cells];
    next[chosen * 9 + i] = turn;
    setCells(next);
    setTurn(turn === "X" ? "O" : "X");
    const open = positions.filter((j) => !result(next.slice(j * 9, j * 9 + 9)));
    force(open.includes(i) ? i : null);
    choose(open.includes(i) ? i : (open[0] ?? chosen));
  }
  return (
    <>
      <p>
        Two players share one device. Win three small boards in a row. Your
        square sends the next player to the matching board. If it’s closed, they
        can choose any open board.
      </p>
      <strong role="status">
        {end
          ? end === "–"
            ? "Draw"
            : end + " wins!"
          : `${turn} to play · ${forced === null ? "Choose any open board" : "Play board " + (forced + 1)}`}
      </strong>
      <div className={styles.boards}>
        <div>
          <small>Board map</small>
          <div className={styles.grid}>
            {boards.map((row, b) => (
              <button
                key={b}
                aria-label={`Board ${b + 1}${wins[b] ? " · " + wins[b] : ""}`}
                aria-pressed={b === chosen}
                disabled={
                  !!end || !!wins[b] || (forced !== null && b !== forced)
                }
                onClick={() => choose(b)}
              >
                {wins[b] ||
                  (!row.some(Boolean) ? (
                    <span className={styles.hint}>{b + 1}</span>
                  ) : (
                    <span className={styles.map}>
                      {row.map((v, i) => (
                        <span key={i}>{v || "·"}</span>
                      ))}
                    </span>
                  ))}
              </button>
            ))}
          </div>
        </div>
        <div>
          <small>Board {chosen + 1}</small>
          <div className={styles.grid}>
            {boards[chosen].map((v, i) => (
              <button
                key={i}
                aria-label={`Square ${i + 1} ${v || "empty"}`}
                disabled={!!v || !!end}
                onClick={() => play(i)}
              >
                {v || <span className={styles.hint}>{i + 1}</span>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
function Memory() {
  const [deck, deal] = useState<string[]>([]);
  const [open, flip] = useState<number[]>([]);
  const [matched, match] = useState<number[]>([]);
  const [moves, count] = useState(0);
  useEffect(() => {
    if (open.length !== 2) return;
    const timer = setTimeout(() => flip([]), 850);
    return () => clearTimeout(timer);
  }, [open]);
  function start() {
    const cards = "ABCDEFABCDEF".split("");
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    deal(cards);
  }
  function reveal(i: number) {
    if (open.length === 2) return;
    if (!open.length) {
      flip([i]);
      return;
    }
    count(moves + 1);
    if (deck[i] === deck[open[0]]) {
      match([...matched, open[0], i]);
      flip([]);
    } else flip([...open, i]);
  }
  return (
    <>
      <p>
        Flip two tiles at a time. Find all six matching pairs in as few turns as
        possible.
      </p>
      {!deck.length ? (
        <button className="btn" onClick={start}>
          Shuffle and play
        </button>
      ) : (
        <>
          <strong role="status">
            {matched.length === 12
              ? "All pairs found!"
              : matched.length / 2 + " / 6 pairs"}{" "}
            · {moves} {moves === 1 ? "turn" : "turns"}
          </strong>
          <div className={styles.memory}>
            {deck.map((letter, i) => {
              const shown = open.includes(i) || matched.includes(i);
              return (
                <button
                  key={i}
                  disabled={shown || open.length === 2}
                  aria-label={`Tile ${i + 1} ${shown ? letter : "hidden"}`}
                  onClick={() => reveal(i)}
                >
                  {shown ? letter : "?"}
                </button>
              );
            })}
          </div>
        </>
      )}
    </>
  );
}
export default function Games() {
  const [game, select] = useState(0);
  const [round, reset] = useState(0);
  return (
    <div className={styles.games}>
      <div className="choices">
        {["Super Tic-Tac-Toe", "Memory pairs"].map((label, i) => (
          <button
            key={label}
            aria-pressed={game === i}
            onClick={() => select(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div key={round}>{game === 0 ? <SuperGrid /> : <Memory />}</div>
      <button className={styles.reset} onClick={() => reset(round + 1)}>
        <RotateCcw />
        Restart
      </button>
    </div>
  );
}
