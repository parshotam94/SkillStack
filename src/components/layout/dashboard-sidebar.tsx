"use client";

import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  CheckSquare, 
  Settings, 
  LogOut, 
  Search,
  PlusCircle,
  Database
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  type: "admin" | "user";
}

export function DashboardSidebar({ type }: SidebarProps) {
  const pathname = usePathname();

  const adminLinks = [
    { name: "Overview", href: "/admin", icon: LayoutDashboard },
    { name: "Manage Blogs", href: "/admin/blogs", icon: BookOpen },
    { name: "Manage Notes", href: "/admin/notes", icon: FileText },
    { name: "Design Questions", href: "/admin/questions", icon: Database },
  ];

  const userLinks = [
    { name: "Feed", href: "/user", icon: LayoutDashboard },
    { name: "Curated Tracks", href: "/user/questions", icon: CheckSquare },
    { name: "Resources", href: "/user/resources", icon: Search },
  ];

  const links = type === "admin" ? adminLinks : userLinks;

  return (
    <div className="flex flex-col h-full bg-card border-r shadow-sm w-64 fixed left-0 top-0 overflow-y-auto">
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-headline font-bold">
            S
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-primary">SkillStack</span>
        </Link>
        <div className="mt-2">
          <span className="text-[10px] uppercase font-bold tracking-widest text-muted-foreground bg-muted px-2 py-0.5 rounded">
            {type} PANEL
          </span>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map((link) => {
          const isActive = pathname === link.href;
          return (
            <Link key={link.href} href={link.href}>
              <Button
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3 h-11 px-3",
                  isActive ? "text-primary font-semibold" : "text-muted-foreground"
                )}
              >
                <link.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                {link.name}
              </Button>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t space-y-1">
        <Button variant="ghost" className="w-full justify-start gap-3 h-11 px-3 text-muted-foreground">
          <Settings className="w-5 h-5" />
          Settings
        </Button>
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start gap-3 h-11 px-3 text-destructive hover:text-destructive hover:bg-destructive/10">
            <LogOut className="w-5 h-5" />
            Sign Out
          </Button>
        </Link>
      </div>
    </div>
  );
}
