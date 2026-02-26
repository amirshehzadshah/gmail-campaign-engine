import Link from "next/link";
import { ReactNode } from "react";

export default function DashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <div
        style={{
          width: 250,
          background: "#111",
          color: "white",
          padding: 20,
        }}
      >
        <h2>Dashboard</h2>

        <ul style={{ listStyle: "none", padding: 0 }}>
          <li><Link href="/dashboard">Home</Link></li>
          <li><Link href="/dashboard/send-email">Send Email</Link></li>
          <li><Link href="/dashboard/users">Users</Link></li>
          <li><Link href="/dashboard/send-bulk">Send Bulk</Link></li>
          <li><Link href="/dashboard/templates">Templates</Link></li>
        </ul>

        <br />

        <a href="/api/auth/logout" style={{ color: "red" }}>
          Logout
        </a>
      </div>

      {/* Main Content */}
      <div style={{ flex: 1, padding: 40 }}>
        {children}
      </div>
    </div>
  );
}
