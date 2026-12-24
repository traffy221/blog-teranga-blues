import { ogImage, ogSize } from "@/lib/og";

export const alt = "Téranga Blues, essais et chroniques depuis Dakar";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage("Essais et chroniques depuis Dakar");
}
