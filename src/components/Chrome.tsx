"use client";
import { usePathname } from "next/navigation";

// דף הנחיתה הוא שער לפני האתר, ולכן אינו נושא את התפריט והתחתית שלו
export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/start" || path?.startsWith("/start/")) return null;
  return <>{children}</>;
}
