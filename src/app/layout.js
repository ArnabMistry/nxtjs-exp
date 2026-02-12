import "./globals.css";
// import DarkVeil from "./darkveil";
export const metadata = {
  title: "arnabkawebsite",
  description: "Just messing around nextjs + react + tailwindcss."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
