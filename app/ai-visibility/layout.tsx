import type { Metadata } from "next";
import { IBM_Plex_Mono } from "next/font/google";

/* Utility face for counts, labels and the AI question cards. Display and body
   faces (Instrument Serif, Hanken Grotesk) come from the root layout. */
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: { absolute: "AI search check: faith-based organisations | CRC Public Relations" },
  description: "What ChatGPT, Perplexity, Google AI Overviews and Gemini say when faith-based organisations ask for PR help.",
  robots: { index: false, follow: false, nocache: true },
};

export default function AiVisibilityLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={`${mono.variable} min-h-screen bg-[#F5F2EC] text-[#3D3D3D]`}>
      {children}
    </div>
  );
}
