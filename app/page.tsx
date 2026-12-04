import ClientPage from "./calendar/ClientPage";

// Next.jsのApp Routerでは、`metadata`オブジェクトを使用して、アプリケーションのメタデータを定義できます。ここでは、ページのタイトルを指定しています。
export const metadata = {
  title: "共有カレンダー",
};
// Next.jsのApp Routerでは、`metadata`オブジェクトを使用して、アプリケーションのメタデータを定義できます。ここでは、ページのタイトルを指定しています。
export default function Page() {
  return <ClientPage />;
}
