import { GeistSans } from "geist/font/sans";
import { Header } from "@/components/Header";
import { site, profile as p } from "@/data";
import { ArrowUp } from "lucide-react";
import "./globals.css";
export const metadata = {
  metadataBase: site,
  openGraph: {
    images: [
      {
        url: "/social.png",
        alt: "Eva Jahan | Portfolio",
        width: 1200,
        height: 630,
      },
    ],
  },
  title: {
    default: p.name + " — CSE Student · SQA & SRE",
    template: "%s | Eva Jahan",
  },
  description:
    p.role +
    " in " +
    p.location +
    " seeking SQA and SRE internships. Explore projects, education and recognition.",
};
function Footer() {
  return (
    <footer className="wrap flex flex-wrap justify-between items-center">
      <small>
        © {new Date().getFullYear()} {p.name}
      </small>
      <a href="#top">
        Back to top <ArrowUp />
      </a>
    </footer>
  );
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body className={GeistSans.className} id="top">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{if(localStorage.theme==='light')document.documentElement.dataset.theme='light'}catch{}",
          }}
        />
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main" className="wrap" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
