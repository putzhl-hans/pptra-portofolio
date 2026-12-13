import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem("theme");
    var dark = stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.classList.toggle("dark", dark);
  } catch (e) {}
})();
`;

export const metadata: Metadata = {
  title: "Pptra — UI/UX Designer & Frontend Developer",
  description:
    "UI/UX Designer & Frontend Developer based in Indonesia. I don't learn to collect answers. I learn to ask better questions.",
  metadataBase: new URL("https://pptra.id"),
  openGraph: {
    title: "Pptra — UI/UX Designer & Frontend Developer",
    description:
      "UI/UX Designer & Frontend Developer based in Indonesia. I don't learn to collect answers. I learn to ask better questions.",
    type: "website",
    url: "https://pptra.id",
    images: [
      {
        url: "/assets/images/okok.jpeg",
        width: 800,
        height: 800,
        alt: "Putra profile photo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pptra — UI/UX Designer & Frontend Developer",
    description:
      "UI/UX Designer & Frontend Developer based in Indonesia. I don't learn to collect answers. I learn to ask better questions.",
    images: ["/assets/images/okok.jpeg"],
  },
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
