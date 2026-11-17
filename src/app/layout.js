import "./globals.css";
import Providers from "@/components/Providers";
import ShopShell from "@/components/ShopShell";

export const metadata = {
  title: "MedPoint — Onlayn dorixona",
  description: "MedPoint: dori vositalarini onlayn buyurtma qiling",
};

export default function RootLayout({ children }) {
  return (
    <html lang="uz">
      <body className="min-h-screen font-sans">
        <Providers>
          <ShopShell>{children}</ShopShell>
        </Providers>
      </body>
    </html>
  );
}
