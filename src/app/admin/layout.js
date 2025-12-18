"use client";

import { useEffect, useState } from "react";
import AdminSidebar from "@/AdminGlobal/AdminSidebar";
import AdminLoader from "@/AdminGlobal/AdminLoader";
import { onAuthStateChange, logoutUser } from "@/lib/auth-client";

export default function AdminLayout({ children }) {
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      if (!user) {
        const redirectUrl = window.location.pathname + window.location.search;
        window.location.href = `/auth/login?redirect=${encodeURIComponent(
          redirectUrl
        )}`;
      } else {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <div className="flex font-poppins">

      {loading && <AdminLoader />}

      <AdminSidebar
        sidebarOpen={sidebarOpen}
        closeSidebar={() => setSidebarOpen(false)}
        logoutUser={logoutUser}
      />

      <main className="flex-1 p-6">{children}</main>
    </div>
  );
}
