'use client'
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function SellerLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    // Only check auth for dashboard, not login page
    if (pathname !== '/seller/login') {
      const token = localStorage.getItem('sellerToken');
      if (!token) {
        router.push('/seller/login');
      }
    }
  }, [pathname, router]);

  return <>{children}</>;
}

