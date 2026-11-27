export const siteConfig = {
  whatsapp: {
    number: "+92 323 2740545",
    internationalNumber: "923232740545",
    url: "https://wa.me/923232740545",
  },
  social: [
    { id: "instagram", label: "Instagram", href: null },
    { id: "tiktok", label: "TikTok", href: null },
    { id: "facebook", label: "Facebook", href: null },
    { id: "youtube", label: "YouTube", href: null },
  ],
} as const;

export function whatsappUrl(greeting: string): string {
  return `${siteConfig.whatsapp.url}?text=${encodeURIComponent(greeting)}`;
}
