import ReaderNavbar from "@/components/reader/ReaderNavbar";
import Masthead from "@/components/reader/Masthead";
import Footer from "@/components/layout/Footer";

export const metadata = {
  title: "The CloudySec Digest",
  description: "European cyber intelligence, weekly. AI-curated threat intelligence for enterprise security leaders. Published by CLOUDYRION GmbH.",
};

export default function ReaderLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Masthead />
      <ReaderNavbar />
      <main className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12 py-10 min-h-[60vh]">
        {children}
      </main>
      <Footer />
    </>
  );
}
