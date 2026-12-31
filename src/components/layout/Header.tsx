"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { Bell, ChevronDown, Download, Menu, Search, ShoppingBag, X } from "lucide-react";
import { features } from "@/config/features";
import { isNavGroup, mainNav, siteConfig, type NavGroup } from "@/config/site";
import { AppPromptZone } from "@/features/home/components/AppPrompt";
import { cartCount, useCart } from "@/features/shop/store/cart";
import { buttonVariants, ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Container } from "./Container";
import { Logo } from "./Logo";

/**
 * @param overlay  Transparent header that floats over a full-bleed hero (homepage).
 *                 Turns solid white once the page is scrolled or the menu opens.
 *
 * Nav links point at built pages and navigate normally. On the home page versions, notifications open the app download popup.
 */
export function Header({ overlay = false }: { overlay?: boolean }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const transparent = overlay && !scrolled && !open;

  return (
    <header
      data-transparent={transparent || undefined}
      className={cn(
        "group/header top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300",
        overlay ? "fixed inset-x-0" : "sticky",
        transparent
          ? "border-transparent bg-transparent"
          : "bg-white/95 backdrop-blur",
        !transparent && (scrolled ? "border-border shadow-[0_4px_20px_rgba(17,20,24,0.06)]" : "border-transparent"),
      )}
    >
      <Container className="flex h-[88px] items-center gap-4 2xl:gap-6">
        <Logo priority />

        <nav aria-label="Main" className="ml-auto hidden items-center xl:flex 2xl:gap-1">
          {/* usePathname is request data: stream the active state, prerender plain links */}
          <Suspense fallback={<NavLinks variant="desktop" />}>
            <ActiveNavLinks variant="desktop" />
          </Suspense>
        </nav>

        <div className="ml-auto flex items-center gap-1 xl:ml-0">
          <Link href="/search" aria-label="Search" className={cn(buttonVariants({ variant: "ghost", size: "icon" }), iconTone(transparent))}>
            <Search className="!size-5" />
          </Link>
          <AppPromptZone className="contents">
            <Link
              href="/notifications"
              aria-label="Notifications (new)"
              className={cn(buttonVariants({ variant: "ghost", size: "icon" }), iconTone(transparent), "relative hidden sm:inline-flex")}
            >
              <Bell className="!size-5" />
              <span className={cn("absolute right-2.5 top-2.5 size-2 rounded-full bg-primary ring-2 ring-white")} />
            </Link>
          </AppPromptZone>
          {features.shop && <CartButton />}
          {features.auth && (
            <ButtonLink href="/login" variant="outline" size="sm" className="ml-1 hidden md:inline-flex">
              Log in
            </ButtonLink>
          )}
          <ButtonLink
            href={siteConfig.appLinks.smart}
            target="_blank"
            rel="noopener noreferrer"
            size="sm"
            className={cn(
              "ml-1 hidden md:inline-flex 2xl:ml-2",
              transparent && "rounded-full shadow-[0_4px_18px_rgba(0,0,0,0.25)]",
            )}
          >
            Download App <Download />
          </ButtonLink>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
            className={cn(buttonVariants({ variant: "ghost", size: "icon" }), iconTone(transparent), "xl:hidden")}
          >
            {open ? <X className="!size-6" /> : <Menu className="!size-6" />}
          </button>
        </div>
      </Container>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 top-[88px] bottom-0 z-40 overflow-y-auto border-t border-border bg-white xl:hidden"
      >
        <Container className="py-4">
          <nav aria-label="Mobile" className="flex flex-col" onClickCapture={() => setOpen(false)}>
            <Suspense fallback={<NavLinks variant="mobile" />}>
              <ActiveNavLinks variant="mobile" />
            </Suspense>
          </nav>
          <ButtonLink
            href={siteConfig.appLinks.smart}
            target="_blank"
            rel="noopener noreferrer"
            size="lg"
            className="mt-6 w-full"
            onClick={() => setOpen(false)}
          >
            Download the App <Download />
          </ButtonLink>
        </Container>
      </div>
    </header>
  );
}

function CartButton() {
  const items = useCart((s) => s.items);
  const count = cartCount(items);
  return (
    <Link href="/shop/cart" aria-label={`Cart, ${count} items`} className={cn(buttonVariants({ variant: "ghost", size: "icon" }), "relative text-secondary")}>
      <ShoppingBag className="!size-5" />
      {count > 0 && (
        <span className="absolute right-1 top-1 grid size-4.5 place-items-center rounded-full bg-secondary text-[10px] font-bold text-white">
          {count}
        </span>
      )}
    </Link>
  );
}

type NavLinksProps = { variant: "desktop" | "mobile"; pathname?: string };

function ActiveNavLinks(props: Omit<NavLinksProps, "pathname">) {
  const pathname = usePathname();
  return <NavLinks {...props} pathname={pathname} />;
}

const isActive = (href: string, pathname?: string) =>
  !!pathname && (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

const desktopLinkClass =
  "relative rounded-lg px-2 py-2 text-[14px] font-bold whitespace-nowrap transition-colors 2xl:px-3 2xl:text-[15px] hover:text-primary group-data-[transparent]/header:[text-shadow:0_1px_10px_rgba(0,0,0,0.55)]";
const toneClass = (active: boolean) =>
  active ? "text-secondary" : "text-ink group-data-[transparent]/header:text-white group-data-[transparent]/header:hover:text-primary";

function ActiveUnderline() {
  return <span className="absolute inset-x-2 -bottom-[26px] 2xl:inset-x-3 h-0.5 rounded-full bg-secondary" />;
}

function NavLinks({ variant, pathname }: NavLinksProps) {
  return mainNav.map((item) => {
    if (isNavGroup(item)) {
      return variant === "desktop" ? (
        <NavDropdown key={item.label} group={item} pathname={pathname} />
      ) : (
        <MobileNavGroup key={item.label} group={item} pathname={pathname} />
      );
    }
    const active = isActive(item.href, pathname);
    return (
      <Link
        key={item.href}
        href={item.href}
        aria-current={active ? "page" : undefined}
        className={cn(
          variant === "desktop" ? desktopLinkClass : "border-b border-border py-4 font-display text-2xl font-bold uppercase",
          toneClass(active),
        )}
      >
        {item.label}
        {variant === "desktop" && active && <ActiveUnderline />}
      </Link>
    );
  });
}

/** Desktop dropdown: opens on hover or click, closes on outside click, Escape or navigation. */
function NavDropdown({ group, pathname }: { group: NavGroup; pathname?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const active = group.items.some((i) => isActive(i.href, pathname));

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={cn(desktopLinkClass, toneClass(active), "flex items-center gap-1")}
      >
        {group.label}
        <ChevronDown className={cn("size-4 transition-transform", open && "rotate-180")} />
        {active && <ActiveUnderline />}
      </button>
      {/* pt bridges the gap so the hover doesn't drop between button and panel */}
      <div hidden={!open} className="absolute left-0 top-full z-50 pt-3">
        <ul className="min-w-56 rounded-xl border border-border bg-white p-2 shadow-[0_12px_32px_rgba(17,20,24,0.12)]">
          {group.items.map((item) => {
            const itemActive = isActive(item.href, pathname);
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={itemActive ? "page" : undefined}
                  className={cn(
                    "block rounded-lg px-3 py-2.5 text-[15px] font-bold transition-colors hover:bg-page hover:text-primary",
                    itemActive ? "text-secondary" : "text-ink",
                  )}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

function MobileNavGroup({ group, pathname }: { group: NavGroup; pathname?: string }) {
  return (
    <div className="border-b border-border py-4">
      <p className="font-display text-2xl font-bold uppercase text-ink">{group.label}</p>
      <ul className="mt-2 flex flex-col">
        {group.items.map((item) => {
          const active = isActive(item.href, pathname);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn("block py-2 pl-4 text-lg font-bold", active ? "text-secondary" : "text-ink hover:text-primary")}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function iconTone(transparent: boolean) {
  return cn("text-secondary", transparent && "rounded-full bg-white/90 shadow-[0_4px_14px_rgba(0,0,0,0.18)] hover:bg-white");
}
