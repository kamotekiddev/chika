import { renderShareImage, SHARE_IMAGE_SIZE } from "@/libs/shareImage";

export const alt = "Chika: Ano'ng chika? Catch up with your people, live.";
export const size = SHARE_IMAGE_SIZE;
export const contentType = "image/png";

export default function Image() {
  return renderShareImage();
}
