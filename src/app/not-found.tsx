"use client";

import Link from "next/link";
import { useClientLocale } from "@/lib/client-locale";

export default function NotFound() {
  const { locale, dictionary, homeHref } = useClientLocale();

  return (
    <div lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} style={styles.page}>
      <div style={styles.card}>
        <p style={styles.eyebrow}>{dictionary.meta.shortName}</p>
        <h1 style={styles.title}>{dictionary.common.notFoundTitle}</h1>
        <p style={styles.text}>{dictionary.common.notFoundText}</p>
        <Link href={homeHref} style={styles.link}>
          {dictionary.common.notFoundCta}
        </Link>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#F7F3EA",
    color: "#12352C",
    fontFamily: "Georgia, serif",
    padding: "24px",
  },
  card: {
    width: "min(100%, 640px)",
    borderRadius: "20px",
    border: "1px solid rgba(18, 53, 44, 0.12)",
    background: "#FFFFFF",
    padding: "32px",
    boxShadow: "0 20px 60px rgba(18, 53, 44, 0.08)",
  },
  eyebrow: {
    margin: 0,
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.16em",
    textTransform: "uppercase" as const,
    color: "#8A6A22",
  },
  title: {
    margin: "16px 0 0",
    fontSize: "clamp(28px, 5vw, 44px)",
    lineHeight: 1.15,
  },
  text: {
    margin: "16px 0 0",
    fontSize: "16px",
    lineHeight: 1.7,
    color: "rgba(18, 53, 44, 0.72)",
  },
  link: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    marginTop: "28px",
    borderRadius: "999px",
    background: "#12352C",
    color: "#FFFFFF",
    padding: "14px 24px",
    fontSize: "14px",
    fontWeight: 700,
    textDecoration: "none",
  },
} satisfies Record<string, React.CSSProperties>;
