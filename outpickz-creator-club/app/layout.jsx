import "./globals.css";

const faviconPath = "/assets/img/favicons";

export const metadata = {
  title: "Creator Club | OUTPICKZ",
  description: "Join the Outpickz Creator Club. Create, collaborate, and grow through barter partnerships.",
  icons: {
    icon: [
      { url: `${faviconPath}/favicon-96x96.png`, type: "image/png", sizes: "96x96" },
      { url: `${faviconPath}/favicon.svg`, type: "image/svg+xml" },
    ],
    shortcut: `${faviconPath}/favicon.ico`,
    apple: [{ url: `${faviconPath}/apple-touch-icon.png`, sizes: "180x180" }],
  },
  manifest: `${faviconPath}/site.webmanifest`,
  appleWebApp: { title: "Outpickz" },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}
