import type { ReactNode } from "react";
import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";

type InteriorPageProps = {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children: ReactNode;
};

export default function InteriorPage({
  children,
}: InteriorPageProps) {
  return (
    <>
      <SiteHeader />
      <main className="interior-page">

        {children}
      </main>
      <SiteFooter />
    </>
  );
}
