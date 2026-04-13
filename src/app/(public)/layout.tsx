import PublicLayout from "@/layouts/public/PublicLayout";
import "@/styles/main.css";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import NextTopLoader from "nextjs-toploader";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <NextTopLoader showSpinner={false} color="#c5a46d" />
      <PublicLayout>{children}</PublicLayout>
    </>
  );
}
