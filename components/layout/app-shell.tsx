import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
export function AppShell({ children }: { children: React.ReactNode }) { return <div className="flex min-h-screen"><Sidebar/><div className="min-w-0 flex-1"><Topbar/><main className="mx-auto max-w-6xl p-6 md:p-10">{children}</main></div></div>; }
