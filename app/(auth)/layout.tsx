import type { Metadata } from "next";

// Giriş/kayıt/şifre ekranları: aranacak içerik yok, ana sayfayla aynı başlığı taşıyıp yarışmasınlar.
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return children;
}
