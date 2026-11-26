import type { Metadata } from "next";
import { GameWall } from "@/components/GameWall";
import { GAMES_CHECKED_AT } from "@/data/games";
import { SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${SITE_NAME}: שבע ערים, רמז אחד לכל אחת` },
  description: "מדריך בעברית לגיימרים שיוצאים מישראל: ארקיידים, חנויות רטרו, ברי גיימינג וחנויות קלפים בשבע ערים.",
  openGraph: {
    title: `${SITE_NAME}: שבע ערים, רמז אחד לכל אחת`,
    description: "מדריך בעברית לגיימרים שיוצאים מישראל: ארקיידים, חנויות רטרו, ברי גיימינג וחנויות קלפים בשבע ערים.",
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
