import MainLayout from "@/layouts/main/MainLayout";
import "@/styles/main.css";
import NextTopLoader from "nextjs-toploader";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NextTopLoader showSpinner={false} color="#c5a46d" />
      <MainLayout>{children}</MainLayout>
    </>
  );
}
