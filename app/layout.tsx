import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Prathamesh Taware | AI Engineer & Full-Stack Developer",
  description:
    "AI Engineer & Full-Stack Developer building low-latency LLM orchestration pipelines. Codeforces Expert (1650+), Patent on cross-vendor LLM memory sync, and Indic-Language RAG researcher.",
  keywords: [
    "Prathamesh Taware",
    "AI Engineer",
    "Full-Stack Developer",
    "LangGraph",
    "LLM Orchestration",
    "FastAPI",
    "React",
    "Next.js",
    "Vector Databases",
    "Codeforces Expert",
  ],
  authors: [{ name: "Prathamesh Taware", url: "https://github.com/PrathameshTawar" }],
  creator: "Prathamesh Taware",
  openGraph: {
    title: "Prathamesh Taware | AI Engineer & Full-Stack Developer",
    description: "Building low-latency LLM orchestration pipelines and high-performance full-stack systems.",
    type: "website",
    url: "https://github.com/PrathameshTawar/portfolio",
  },
  icons: {
    icon: "/icon.svg",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0714",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem("portfolio-theme");if(t==="light"){document.documentElement.classList.remove("dark");document.documentElement.classList.add("light");document.documentElement.style.colorScheme="light";}}catch(e){}})();`,
          }}
        />
      </head>
      <body
        suppressHydrationWarning
        className="min-h-screen bg-background text-foreground antialiased selection:bg-[#38A8FF]/25 selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
