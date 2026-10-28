import { Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import {
  Sun, ShoppingBasket, HeartPulse, Briefcase, Store, MessageCircle, Bot, Fuel,
  Settings, LogOut, Menu, X,
} from "lucide-react";

type NavItem = { to: string; label: string; icon: typeof Sun; blurb: string };

const GROUPS: { heading: string; items: NavItem[] }[] = [
  {
    heading: "Everyday",
    items: [
      { to: "/home", label: "Today", icon: Sun, blurb: "What to do now" },
      { to: "/market", label: "Prices", icon: ShoppingBasket, blurb: "Where it's cheap" },
      { to: "/care", label: "Health", icon: HeartPulse, blurb: "Medicine & clinics" },
      { to: "/work", label: "Work", icon: Briefcase, blurb: "Jobs & earnings" },
      { to: "/shop", label: "My Shop", icon: Store, blurb: "Stock & profit" },
    ],
  },
  {
    heading: "Assistant",
    items: [{ to: "/ask", label: "Ask Sabi", icon: MessageCircle, blurb: "Your assistant" }],
  },
  {
    heading: "SmaiOnyix Field",
    items: [
      { to: "/beings", label: "SmaiBeings", icon: Bot, blurb: "Your workforce" },
      { to: "/onyix", label: "Onyix", icon: Fuel, blurb: "Fuel & wallet" },
    ],
  },
];

const MOBILE_PRIMARY: NavItem[] = GROUPS[0].items.slice(0, 4).concat([GROUPS[1].items[0]]);
const MOBILE_MORE: NavItem[] = [
  ...GROUPS[0].items.slice(4),
  ...GROUPS[2].items,
  { to: "/settings", label: "Settings", icon: Settings, blurb: "Money & account" },
];

function NavLink({ item, onNavigate }: { item: NavItem; onNavigate?: () => void }) {
  return (
    <Link
      to={item.to}
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-md px-3 py-2 text-sidebar-foreground/85 transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
    >
      <item.icon className="h-5 w-5 shrink-0" strokeWidth={1.8} />
      <span className="min-w-0">
        <span className="block text-sm font-medium leading-tight">{item.label}</span>
        <span className="block text-[11px] leading-tight text-sidebar-foreground/55">{item.blurb}</span>
      </span>
    </Link>
  );
}

export function AppShell({ children, title, subtitle }: { children: ReactNode; title?: string; subtitle?: string }) {
  const navigate = useNavigate();
  const router = useRouter();
  const queryClient = useQueryClient();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") router.invalidate();
    });
    return () => sub.subscription.unsubscribe();
  }, [router]);

  async function signOut() {
    await queryClient.cancelQueries();
    queryClient.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  }

  return (
    <div className="min-h-screen flex bg-background text-foreground">
      <aside className="hidden md:flex md:w-64 shrink-0 flex-col border-r border-sidebar-border bg-sidebar">
        <div className="px-5 pt-7 pb-5">
          <div className="headline text-3xl text-sidebar-foreground">Sabi</div>
          <div className="mt-1 text-xs text-sidebar-foreground/60">Know before you spend.</div>
        </div>
        <nav className="flex-1 px-3 pb-4 overflow-y-auto">
          {GROUPS.map((group) => (
            <div key={group.heading} className="mb-4">
              <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-[0.16em] text-sidebar-foreground/45">
                {group.heading}
              </div>
              <div className="space-y-0.5">
                {group.items.map((item) => (
                  <NavLink key={item.to} item={item} />
                ))}
              </div>
            </div>
          ))}
          <div className="border-t border-sidebar-border pt-3">
            <Link
              to="/settings"
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sidebar-foreground/70 hover:bg-sidebar-accent"
              activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
            >
              <Settings className="h-5 w-5" strokeWidth={1.8} /> <span className="text-sm">Settings</span>
            </Link>
          </div>
        </nav>
        <button
          onClick={signOut}
          className="mx-3 mb-4 flex items-center gap-2 rounded-md px-3 py-2 text-sm text-sidebar-foreground/60 hover:bg-sidebar-accent"
        >
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-border bg-card/95 px-4 py-2.5 md:hidden">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="min-w-0 flex-1 text-center">
            <h1 className="truncate headline text-lg">{title ?? "Sabi"}</h1>
          </div>
          <span className="w-8" />
        </header>

        <header className="hidden md:flex items-center justify-between gap-3 border-b border-border bg-card px-8 py-3">
          <div className="min-w-0">
            <h1 className="truncate headline text-xl">{title ?? "Sabi"}</h1>
            <p className="truncate text-xs text-muted-foreground">
              {subtitle ?? "Real prices from real people. No guessing."}
            </p>
          </div>
        </header>

        <main className="flex-1 min-w-0 px-4 md:px-8 py-4 pb-24 md:pb-8">{children}</main>

        <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 grid grid-cols-5 border-t border-border bg-card">
          {MOBILE_PRIMARY.map(({ to, label, icon: Icon }) => (
            <Link
              key={to}
              to={to}
              className="flex flex-col items-center gap-0.5 py-2 text-[10px] text-muted-foreground"
              activeProps={{ className: "text-primary" }}
            >
              <Icon className="h-5 w-5" strokeWidth={1.8} />
              {label}
            </Link>
          ))}
          <button
            onClick={() => setMenuOpen(true)}
            className="flex flex-col items-center gap-0.5 py-2 text-[10px] text-muted-foreground"
          >
            <Menu className="h-5 w-5" strokeWidth={1.8} />
            More
          </button>
        </nav>
      </div>

      {menuOpen && (
        <div className="md:hidden fixed inset-0 z-30 bg-foreground/30" onClick={() => setMenuOpen(false)}>
          <div
            className="absolute inset-y-0 left-0 w-72 max-w-[85vw] bg-sidebar text-sidebar-foreground shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 pt-6 pb-4">
              <div>
                <div className="headline text-2xl">Sabi</div>
                <div className="mt-0.5 text-xs text-sidebar-foreground/60">Know before you spend.</div>
              </div>
              <button onClick={() => setMenuOpen(false)} aria-label="Close menu" className="p-1.5 text-sidebar-foreground/70">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="px-3 pb-6 overflow-y-auto max-h-[calc(100vh-8rem)]">
              {GROUPS.map((group) => (
                <div key={group.heading} className="mb-4">
                  <div className="px-3 pb-1 text-[10px] font-mono uppercase tracking-[0.16em] text-sidebar-foreground/45">
                    {group.heading}
                  </div>
                  <div className="space-y-0.5">
                    {group.items.map((item) => (
                      <NavLink key={item.to} item={item} onNavigate={() => setMenuOpen(false)} />
                    ))}
                  </div>
                </div>
              ))}
              <div className="space-y-0.5 border-t border-sidebar-border pt-3">
                {MOBILE_MORE.slice(0, 1).map((item) => (
                  <NavLink key={item.to} item={item} onNavigate={() => setMenuOpen(false)} />
                ))}
                <Link
                  to="/settings"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-3 rounded-md px-3 py-2 text-sidebar-foreground/85 hover:bg-sidebar-accent"
                  activeProps={{ className: "bg-sidebar-accent text-sidebar-accent-foreground" }}
                >
                  <Settings className="h-5 w-5" strokeWidth={1.8} /> <span className="text-sm">Settings</span>
                </Link>
                <button
                  onClick={() => { setMenuOpen(false); signOut(); }}
                  className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sidebar-foreground/60 hover:bg-sidebar-accent"
                >
                  <LogOut className="h-4 w-4" /> <span className="text-sm">Sign out</span>
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
