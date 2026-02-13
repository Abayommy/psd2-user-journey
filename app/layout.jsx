import "./globals.css";

export const metadata = {
  title: "Open Banking User Journey — What Happens When You Link Your Bank Account",
  description: "A step-by-step visual guide to PSD2 Open Banking — how your data moves, who protects it, and why you're always in control. Built by Abayomi Ajayi.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

