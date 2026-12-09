"use client";

// The ask, after the name: one centered paragraph in the reference's style — narrow type, with pictures set
// into the sentence where the reference has its ticket and envelope (a flower, a box of chocolates) and a strip
// of washi tape behind one word as its highlight — revealed a piece at a time, then Accept and Decline.
// The colours are Milo's day: near-black for what matters, the question faded.
//
// The prank: Decline can't be pressed. The moment the pointer reaches it (or a finger lands on it, or it's
// triggered from the keyboard) the two buttons trade places, so what's under you is Accept. Accept stays put.

import { useRef, useState, type ReactNode } from "react";
import { ChocolateBoxIcon, FlowerIcon, WashiTape } from "@/components/date-icons";

type DateAskProps = {
  name: string;
  onAccept?: () => void;
};

const STEP_MS = 70; // between one piece and the next

/* "ABDIAZIZ MOHAMED" or "abdiaziz mohamed" → "Abdiaziz Mohamed" */
export const tidy = (name: string) =>
  name
    .trim()
    .split(/\s+/)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

/* the sentence, piece by piece: words, a picture, the taped word, and the question (faded) */
type Piece =
  | { kind: "word"; text: string; faded?: boolean }
  | { kind: "picture"; node: ReactNode; label: string }
  | { kind: "tape"; text: string };

const words = (text: string, faded = false): Piece[] =>
  text.split(" ").map((w) => ({ kind: "word", text: w, faded }));

export function DateAsk({ name, onAccept }: DateAskProps) {
  const pieces: Piece[] = [
    ...words(`Hey ${tidy(name)}, it's me.`),
    { kind: "picture", label: "a flower", node: <FlowerIcon className="size-[1.05em] -rotate-6" /> },
    ...words("I got you something sweet"),
    { kind: "picture", label: "a box of chocolates", node: <ChocolateBoxIcon className="size-[0.9em] rotate-3 rounded-[0.12em]" /> },
    ...words("because I've been"),
    { kind: "tape", text: "dying" },
    ...words("to ask you:"),
    ...words("will you go on a date with me?", true),
  ];

  /* the question waits a beat after the rest */
  const firstFaded = pieces.findIndex((p) => p.kind === "word" && p.faded);
  const delayOf = (i: number) => i * STEP_MS + (i >= firstFaded ? 250 : 0);
  const buttonsAt = delayOf(pieces.length - 1) + 400;

  const label = pieces.map((p) => (p.kind === "picture" ? `(${p.label})` : p.text)).join(" ");

  return (
    <div className="fixed inset-0 z-10 grid place-items-center p-6">
      <div className="flex flex-col items-center">
        <p
          className="font-primary max-w-[1000px] text-center text-[clamp(1.9rem,4vw,3.6rem)] leading-[1.2] tracking-[-0.01em] text-neutral-900"
          aria-label={label}
        >
          {pieces.map((p, i) => {
            const delay = delayOf(i);
            if (p.kind === "picture") {
              return (
                <Piece key={i} delay={delay} className="pop-in mx-[0.08em] align-[-0.12em]">
                  {p.node}
                </Piece>
              );
            }
            if (p.kind === "tape") {
              /* the tape is laid behind the word a moment after the word lands, left to right */
              return (
                <Piece key={i} delay={delay} className="word-in relative isolate px-[0.12em]">
                  <WashiTape
                    /* an svg ignores `right` when placed absolutely (it keeps its own width), so the width is given */
                    className="tape-in absolute top-[0.2em] -left-[0.06em] -z-10 h-[0.95em] w-[calc(100%+0.12em)] -rotate-2 opacity-90"
                    style={{ animationDelay: `${delay + 350}ms` }}
                  />
                  {p.text}
                </Piece>
              );
            }
            return (
              <Piece key={i} delay={delay} className={`word-in ${p.faded ? "text-neutral-900/50" : ""}`}>
                {p.text}
              </Piece>
            );
          })}
        </p>

        <div className="word-in mt-10" style={{ animationDelay: `${buttonsAt}ms` }}>
          <Choices onAccept={onAccept} />
        </div>
      </div>
    </div>
  );
}

function Piece({ children, delay, className }: { children: ReactNode; delay: number; className: string }) {
  return (
    <>
      <span aria-hidden className={`inline-block ${className}`} style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>{" "}
    </>
  );
}

/* Two equal pills side by side. `swapped` slides each into the other's place: one width plus the gap. */
function Choices({ onAccept }: { onAccept?: () => void }) {
  const [swapped, setSwapped] = useState(false);
  const dodge = () => setSwapped((s) => !s);
  /* On a phone a tap is a pointerdown and then, still, a click. The pointerdown has already swapped the
     buttons; if the click that follows swapped them again, Decline would land right back under the finger.
     So a click within a moment of a touch swap is ignored. */
  const touchSwapAt = useRef(0);
  const shift = "calc(100% + 0.75rem)"; // a button's width plus the gap-3 between them

  const pill =
    "font-albert h-11 w-36 cursor-pointer rounded-full text-[14px] font-medium transition-transform duration-150 ease-out";

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={onAccept}
        className={`${pill} relative z-10 bg-neutral-900 text-white hover:opacity-90`}
        style={{ transform: swapped ? `translateX(${shift})` : undefined }}
      >
        Accept
      </button>
      <button
        type="button"
        /* mouse: it's gone before it can be clicked */
        onPointerEnter={(e) => e.pointerType === "mouse" && dodge()}
        /* touch and pen: there's no hover, so it goes the moment the finger lands */
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") {
            e.preventDefault();
            touchSwapAt.current = e.timeStamp;
            dodge();
          }
        }}
        /* keyboard (or a click that got through anyway): it still won't take. The tap's own click,
           just after its touch swap, is let go */
        onClick={(e) => {
          e.preventDefault();
          if (e.timeStamp - touchSwapAt.current < 800) return;
          dodge();
        }}
        className={`${pill} border border-neutral-900/10 bg-white/60 text-neutral-900 backdrop-blur-sm`}
        style={{ transform: swapped ? `translateX(calc(-1 * ${shift}))` : undefined }}
      >
        Decline
      </button>
    </div>
  );
}
