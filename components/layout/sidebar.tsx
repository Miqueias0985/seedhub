"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Sparkles } from "lucide-react";
import { navigation } from "@/config/navigation";
import { cn } from "@/utils/cn";
export function Sidebar() { const pathname = usePathname(); return <aside className="hidden w-64 shrink-0 border-r bg-card p-4 md:flex md:flex-col"><Link href="/" className="mb-10 flex items-center gap-2 px-2 text-lg font-semibold"><span className="grid size-7 place-items-center rounded-lg bg-primary text-primary-foreground"><Sparkles size={15}/></span>seedhub</Link><nav className="space-y-1">{navigation.map(({ label, href, icon: Icon }) => <Link key={href} href={href} className={cn("flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground", pathname === href && "bg-muted font-medium text-foreground")}><Icon size={17}/>{label}</Link>)}</nav><p className="mt-auto px-3 text-xs leading-5 text-muted-foreground">A clearer way to run your agency.</p></aside>; }
