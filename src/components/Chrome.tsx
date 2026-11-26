"use client";
import { usePathname } from "next/navigation";

// דף הנחיתה יושב בשורש והוא שער לפני האתר, ולכן אינו נושא את התפריט והתחתית שלו
export function Chrome({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  if (path === "/") return null;
  return <>{children}</>;
}
