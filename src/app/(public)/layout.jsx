import { Suspense } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import WhatsAppFloatingButton from "@/components/layout/WhatsAppFloatingButton";
import ReferralCapture from "@/components/common/ReferralCapture";
import AuroraBackdrop from "@/components/common/AuroraBackdrop";
import ScrollProgress from "@/components/common/ScrollProgress";

export default function PublicLayout({ children }) {
  return (
    <>
      <Suspense fallback={null}>
        <ReferralCapture />
      </Suspense>
      <AuroraBackdrop />
      <ScrollProgress />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppFloatingButton />
    </>
  );
}
