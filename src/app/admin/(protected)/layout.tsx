import { redirect } from "next/navigation";
import { requireAdminSession } from "@/auth";
import { AdminShell } from "@/components/admin/AdminShell";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await requireAdminSession();
  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <AdminShell
      userEmail={session.user.email || ""}
      userName={session.user.name || "Partner Admin"}
    >
      {children}
    </AdminShell>
  );
}
