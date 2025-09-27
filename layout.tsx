import "./../styles/globals.css";

export const metadata = {
  title: "AmigoPet – Loja Pet",
  description: "Tudo para seu amigo de quatro patas",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="min-h-screen bg-neutral-50 text-neutral-900 antialiased">
        {children}
      </body>
    </html>
  );
}
