import { Button } from "@/components/ui/button";
import { Home, Bookmark, StickyNote, User } from "lucide-react";
import { useLocation, Link } from "wouter";
import { cn } from "@/lib/utils";

const navItems = [
  { path: "/dashboard", icon: Home, label: "Home" },
  { path: "/saved", icon: Bookmark, label: "Saved" },
  { path: "/notes", icon: StickyNote, label: "Notes" },
  { path: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const [location] = useLocation();

  return (
    <div className="fixed bottom-0 left-1/2 transform -translate-x-1/2 w-full max-w-md bg-card border-t border-border z-50">
      <div className="grid grid-cols-4 py-2">
        {navItems.map(({ path, icon: Icon, label }) => (
          <Link key={path} href={path}>
            <Button
              variant="ghost"
              className={cn(
                "nav-btn flex flex-col items-center justify-center h-auto py-3 px-2 rounded-none",
                location === path && "active"
              )}
            >
              <Icon className="h-5 w-5 mb-1" />
              <span className="text-xs">{label}</span>
            </Button>
          </Link>
        ))}
      </div>
    </div>
  );
}
