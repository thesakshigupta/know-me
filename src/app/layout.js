import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "Sakshi Gupta | Frontend Developer",
  description: "Portfolio of Sakshi Gupta - Computer Science Engineering student specializing in frontend web development with React.js and JavaScript. Building clean, reusable UI components and user-friendly interfaces.",
  keywords: ["Frontend Developer", "React.js", "JavaScript", "Web Development", "Sakshi Gupta", "Portfolio"],
  authors: [{ name: "Sakshi Gupta" }],
  openGraph: {
    title: "Sakshi Gupta | Frontend Developer",
    description: "Crafting Beautiful & Performant Web Experiences",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} antialiased bg-[#0a0a0f] text-white`}
      >
        {children}
      </body>
    </html>
  );
}
