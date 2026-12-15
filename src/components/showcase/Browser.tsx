import type { CSSProperties, ReactNode } from "react";

/**
 * A plain desktop browser window: a slim title bar with the three window dots and the address,
 * then a 16:10 screen. The web counterpart of <Phone>. Set the width with `--w`.
 */
export function Browser({
  children,
  url,
  className,
  style,
}: {
  children: ReactNode;
  url?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className ? `sc-browser ${className}` : "sc-browser"} style={style}>
      <div className="sc-browser-bar" aria-hidden="true">
        <span className="sc-browser-dots">
          <i />
          <i />
          <i />
        </span>
        {url && <span className="sc-browser-url">{url}</span>}
      </div>
      <div className="sc-browser-screen">{children}</div>
    </div>
  );
}
