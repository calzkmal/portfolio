import type { CSSProperties, ReactNode } from "react";

/**
 * A front render of an iPhone with its screen cut out. Set the width with the `--w` custom
 * property; everything inside scales from it. The screen sits under the frame, so the frame's
 * corners and Dynamic Island mask whatever is inside.
 */
export function Phone({ children, className, style }: { children: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={className ? `sc-phone ${className}` : "sc-phone"} style={style}>
      <div className="sc-phone-screen">{children}</div>
      <span className="sc-phone-frame" aria-hidden="true" />
    </div>
  );
}
