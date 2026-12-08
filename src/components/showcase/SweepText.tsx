import { Fragment } from "react";

/**
 * A sentence split into numbered letters for the scroll sweep: the parent sets `--lit` (0 to 1)
 * and `--n`, and `.sc-char` in showcase.css colours each letter as the sweep passes it.
 * Screen readers get the sentence whole. "*word*" markers are dropped.
 */
export function sweepCount(text: string) {
  return text.replace(/[*\s]/g, "").length;
}

export function SweepText({ text }: { text: string }) {
  let i = 0;
  const plain = text.replace(/\*/g, "");
  const words = plain.split(/\s+/).map((word) => [...word].map((char) => ({ char, i: i++ })));

  return (
    <>
      <span className="sc-sr">{plain}</span>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <Fragment key={w}>
            {/* The space sits outside the no-wrap word, so lines can break there. */}
            <span className="sc-word">
              {word.map(({ char, i: c }) => (
                <span key={c} className="sc-char" style={{ "--i": c } as React.CSSProperties}>
                  {char}
                </span>
              ))}
            </span>{" "}
          </Fragment>
        ))}
      </span>
    </>
  );
}
