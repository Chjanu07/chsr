import type { Metadata } from "next";
import { AdminHelixConsole } from "@/components/AdminHelixConsole";
import { AdminAuthGuard } from "@/components/AdminAuthGuard";

export const metadata: Metadata = {
  title: "Command Helix — CH & SR LLP Admin",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminAuthGuard>
      <AdminHelixConsole />
    </AdminAuthGuard>;
}
