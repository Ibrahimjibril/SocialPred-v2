import { renderCard } from "../../../lib/ogCard";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "SocialPred prediction";

export default async function Image({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;
  return renderCard(code);
}
