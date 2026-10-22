import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "E-Test Psikotes",
  description: "Platform Tes Psikotes Online Profesional",
};

const DOM_GUARD_SCRIPT = `(function(){
  if (typeof Node !== 'function' || !Node.prototype) return;
  var origRemove = Node.prototype.removeChild;
  Node.prototype.removeChild = function(child) {
    if (child.parentNode !== this) {
      if (child.parentNode) return origRemove.call(child.parentNode, child);
      return child;
    }
    return origRemove.apply(this, arguments);
  };
  var origInsert = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function(newNode, ref) {
    if (ref && ref.parentNode !== this) {
      return this.appendChild(newNode);
    }
    return origInsert.apply(this, arguments);
  };
})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" translate="no" className="notranslate">
      <head>
        <meta name="google" content="notranslate" />
        {/* Cegah crash React (removeChild/insertBefore NotFoundError) bila DOM diubah oleh Google Translate / ekstensi browser */}
        <script dangerouslySetInnerHTML={{ __html: DOM_GUARD_SCRIPT }} />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
