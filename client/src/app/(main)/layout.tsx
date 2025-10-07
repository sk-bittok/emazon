import type { ReactNode } from "react";
import FooterSection from "@/components/footer";
import Navbar from "@/components/navbar";

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="pt-24">
        <main className="p-6 lg:pl-72">{children}</main>
      </div>

      {/*  Footer */}
      <FooterSection />
    </div>
  );
}
