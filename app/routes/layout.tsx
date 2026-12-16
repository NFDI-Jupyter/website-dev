import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router";
import Header from "@/components/common/Header/Header";
import Footer from "@/components/common/Footer/Footer";

export default function Layout() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-white">
      <Header
        heroRef={
          pathname === "/"
            ? (heroRef as React.RefObject<HTMLDivElement>)
            : undefined
        }
      />
      <Outlet context={{ heroRef }} />
      <Footer />
    </div>
  );
}
