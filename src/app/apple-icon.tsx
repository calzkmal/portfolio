import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

/**
 * Home-screen icon for iPhone and iPad, drawn from the same mark as the favicon (app/icon.svg):
 * "c." in Plus Jakarta Sans Bold, white on true black, with the accent dot. iOS rounds the corners
 * itself, so the tile is drawn square here.
 */
export default async function AppleIcon() {
  const svg = await readFile(path.join(process.cwd(), "src/app/icon.svg"), "utf8");
  const square = svg.replace(/ rx="[\d.]+"/, "");
  const src = `data:image/svg+xml;base64,${Buffer.from(square).toString("base64")}`;
  return new ImageResponse(
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} width={size.width} height={size.height} alt="" />,
    size,
  );
}
