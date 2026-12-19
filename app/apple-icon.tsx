import { avatarIcon } from "@/lib/avatar-icon";

// iPhone home screen icon. Square: iOS rounds the corners itself.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return avatarIcon(size.width, false);
}
