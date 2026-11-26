import type { Metadata } from "next";
import { GameWall } from "@/components/GameWall";
import { GAMES_CHECKED_AT } from "@/data/games";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: "כל מה שיצא, וכל מה שבדרך",
  description: "לוח היציאות של PC, PS5 ו-Xbox, והמקומות האמיתיים שמאחורי המשחקים.",
  openGraph: {
    title: `כל מה שיצא, וכל מה שבדרך | ${SITE_NAME}`,
    description: "לוח היציאות של PC, PS5 ו-Xbox, והמקומות האמיתיים שמאחורי המשחקים.",
  },
};

export default function Page() {
  return (
    <>
      <GameWall />
      <p className="wrap start-checked num">הלוח נבדק ב-{GAMES_CHECKED_AT}</p>
    </>
  );
}
