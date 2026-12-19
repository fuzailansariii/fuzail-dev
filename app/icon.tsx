import { avatarIcon } from "@/lib/avatar-icon";

// Browser tab icon: round avatar face. 64px looks sharp on high-density screens.
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return avatarIcon(size.width, true);
}
