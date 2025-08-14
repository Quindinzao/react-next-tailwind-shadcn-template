// External Libraries
import type { AppProps } from "next/app";
import { Geist, Geist_Mono } from "next/font/google";

// Styles
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export default function App({ Component, pageProps }: AppProps) {
  const classNameStr = `
    ${geistSans.className} 
    ${geistMono.className} 
    font-sans min-h-screen bg-background text-foreground p-8 sm:p-16
  `
    
  return (
    <div className={classNameStr}>
      <Component {...pageProps} />
    </div>
  );
}
