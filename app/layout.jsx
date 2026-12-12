export const metadata = {
  title: "Structura — Civil Engineering Academy · HMWSSB Manager (Civil)",
  description:
    "An interactive civil engineering learning platform for the HMWSSB Manager (Civil) examination. Strength of Materials, taught from first principles.",
  keywords: [
    "HMWSSB",
    "Manager Civil",
    "Strength of Materials",
    "Shear Force",
    "Bending Moment",
    "civil engineering",
    "exam preparation"
  ]
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/vendor/katex.min.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
        <link rel="stylesheet" href="/assets/css/style.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
