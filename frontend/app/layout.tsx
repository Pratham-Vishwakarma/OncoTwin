import type { Metadata } from "next";
import "./globals.css";

// // @next-codemod-ignore Cache Components adoption: this segment temporarily allows blocking.
// // Remove this opt-out after verifying the segment passes validation without it.
// // See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
// export const instant = false;

export const metadata: Metadata = {
  title: "OncoTwin | Oncology Digital Twin",
  description: "A dark glassmorphism and neumorphism oncology digital twin research workspace.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
