"use client";

import { useQueryClient } from "@tanstack/react-query";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { toast } from "@/components/ui/toast";
import { useGetMe, useLogout } from "@/hooks";
import type { UserRole } from "@/types";
import { DashboardSidebar } from "./dashboard-sidebar";

const roleNames: Record<UserRole, string> = {
  ADMIN: "Administrator",
  SUPER_ADMIN: "Administrator",
  TECHNICIAN: "Technician",
  CUSTOMER: "Customer",
};

export default function DashboardShell({
  children,
  role,
}: {
  children: ReactNode;
  role: UserRole;
}) {
  const { data } = useGetMe();
  const { mutate: logout, isPending } = useLogout();
  const queryClient = useQueryClient();
  const router = useRouter();
  const user = data?.data.profile;

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: () => {
        queryClient.removeQueries({ queryKey: ["user"] });
        router.replace("/login");
      },
      onError: (error) => {
        toast.add({
          title: "Logout failed",
          description: error.message || "Please try again.",
          type: "error",
        });
      },
    });
  };

  return (
    <SidebarProvider>
      <DashboardSidebar role={role} />
      <SidebarInset className="min-h-svh bg-muted/20">
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between gap-3 border-b bg-background/95 px-3 backdrop-blur sm:px-5">
          <div className="flex min-w-0 items-center gap-3">
            <SidebarTrigger aria-label="Toggle dashboard navigation" />
            <span className="hidden h-6 w-px bg-border sm:block" />
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">
                {roleNames[role]} workspace
              </p>
              <p className="hidden truncate text-xs text-muted-foreground sm:block">
                FieldProBD service management
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden text-right sm:block">
              <p className="max-w-40 truncate text-sm font-medium">
                {user?.name ?? "Account"}
              </p>
              <p className="text-xs text-muted-foreground">
                {user?.email ?? roleNames[role]}
              </p>
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={handleLogout}
              disabled={isPending}
              aria-label="Sign out"
            >
              <LogOut />
              <span className="hidden sm:inline">
                {isPending ? "Signing out" : "Sign out"}
              </span>
            </Button>
          </div>
        </header>
        <main className="mx-auto w-full max-w-screen-2xl p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
