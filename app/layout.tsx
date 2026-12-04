import { ReactNode } from "react";
import "@mantine/core/styles.css";
import { Providers } from "@/app/providers";

// Next.jsのApp Routerでは、`metadata`オブジェクトを使用して、アプリケーションのメタデータを定義できます。ここでは、PWA（Progressive Web App）用のマニフェストファイルのパスを指定しています。
export const metadata = {
  manifest: "/manifest.json",
};
// レイアウトコンポーネントは、アプリケーション全体の共通レイアウトを定義するために使用されます。ここでは、HTMLの基本構造を設定し、`Providers`コンポーネントでラップすることで、アプリケーション全体で必要なコンテキストや状態管理を提供しています。
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ja">
      <head>
        <link rel="apple-touch-icon" href="/icon-192.png" sizes="192x192" />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
