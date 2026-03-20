"use client";

import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  CheckSquare, 
  Settings, 
  LogOut, 
  Database,
  FolderKanban,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export function DashboardSidebar() {
  const pathname = usePathname();

  const mainLinks = [
    { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
    { name: "DSA Sheet", href: "/dashboard/sheet", icon: CheckSquare },
  ];

  const managementLinks = [
    { name: "Custom Collections", href: "/dashboard/collections", icon: FolderKanban },
    { name: "Manage Blogs", href: "/dashboard/blogs", icon: BookOpen },
    { name: "Manage Notes", href: "/dashboard/notes", icon: FileText },
    { name: "Design Questions", href: "/dashboard/questions", icon: Database },
  ];

  return (
    <div className="flex flex-col h-full bg-card border-r shadow-sm w-64 fixed left-0 top-0 overflow-y-auto z-50">
      <div className="p-6 border-b">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-headline font-bold">
            S
          </div>
          <span className="font-headline font-bold text-xl tracking-tight text-primary">SkillStack</span>
        </Link>
      </div>

      <div className="flex-1 px-4 py-6 space-y-8">
        <div>
          <h4 className="px-3 mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Learning</h4>
          <nav className="space-y-1">
            {mainLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 h-11 px-3 transition-all",
                      isActive ? "text-primary font-bold bg-primary/5 border-l-2 border-primary rounded-l-none" : "text-muted-foreground"
                    )}
                  >
                    <link.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                    {link.name}
                  </Button>
                </Link>
              );
            })}
          </nav>
        </div>

        <div>
          <h4 className="px-3 mb-3 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">Management</h4>
          <nav className="space-y-1">
            {managementLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link key={link.href} href={link.href}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className={cn(
                      "w-full justify-start gap-3 h-11 px-3 transition-all",
                      isActive ? "text-primary font-bold bg-primary/5 border-l-2 border-primary rounded-l-none" : "text-muted-foreground"
                    )}
                  >
                    <link.icon className={cn("w-5 h-5", isActive ? "text-primary" : "text-muted-foreground")} />
                    {link.name}
                  </Button>
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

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
