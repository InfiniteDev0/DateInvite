"use client";

// The join dialog from MyPortfolio (after Bencho's), cut down: the hexagon mark, the title, one name input
// shaped like the old "Continue with Google" pill, and Continue. Always open, centered over the sky.

import { useEffect, useRef, useState } from "react";
import { EyeTracker } from "@/components/eye-tracker";

const TITLE = "Join me on this invite";

type JoinDialogProps = {
  onContinue?: (name: string) => void;
};

export function JoinDialog({ onContinue }: JoinDialogProps) {
  const [name, setName] = useState("");
  /* on Continue the card fades out first, and hands the name on once it's gone */
  const [leaving, setLeaving] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className="font-albert fixed inset-0 z-10 grid place-items-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-title"
    >
      <div
        onAnimationEnd={(e) => {
          if (leaving && e.target === e.currentTarget) onContinue?.(name.trim());
        }}
        className={`${leaving ? "dialog-out" : "dialog-in"} relative w-full max-w-[385px] rounded-[26px] bg-white px-[34px] pt-10 pb-8 text-neutral-900`}
      >
        <div className="flex flex-col items-center text-center">
          {/* the mark: the eye tracker in a hexagon, as MyPortfolio's navbar shows it. "Hex flat" lies on a
              flat side and spans 94% of its box, so 42px draws it at the 40px slot. It watches the cursor
              anywhere on the page (within="main"). follow is kept low: watching the whole page, the pointer is
              usually far off, and a full turn slides the far eye past the hexagon's edge */}
          <div className="eyt-mark grid size-10 place-items-center">
            <EyeTracker shape="Hex flat" size={42} eyeScale={1.5} follow={35} within="main" />
          </div>
          <h2 id="join-title" className="mt-4 text-2xl font-semibold tracking-tight">
            {TITLE}
          </h2>
        </div>

        <form
          className="mt-8"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || leaving) return;
            /* with reduced motion there's no fade to wait for */
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) onContinue?.(name.trim());
            else setLeaving(true);
          }}
        >
          <input
            ref={inputRef}
            type="text"
            required
            autoComplete="given-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name my dear"
            aria-label="Your name"
            className="h-10 w-full rounded-full border border-neutral-900/15 bg-transparent px-5 text-center text-[14px] font-medium text-neutral-900 outline-none transition-colors placeholder:font-normal placeholder:text-neutral-500 hover:bg-neutral-900/[0.03] focus:border-neutral-900/40 focus:bg-neutral-900/[0.03]"
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-3 h-10 w-full cursor-pointer rounded-full bg-neutral-900 text-[14px] font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-default disabled:opacity-40"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  );
}
