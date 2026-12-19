"use client";

import { ArrowRight, BadgeDollarSign, Camera, Images, MessageCircle, Newspaper, Orbit, Phone, ShoppingBag, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { RentalCartButton } from "@/components/rental/rental-cart-button";

const defaultNav = [
  { href: "/", label: "Trang chủ" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/thue-trang-phuc", label: "Thuê Trang Phục" },
  { href: "/album-concept", label: "Album Concept" },
  { href: "/ai-concept", label: "AI Concept" },
  { href: "/tin-tuc", label: "Tin tức" },
];

function BrandLogo({ className, fetchPriority = "auto" }: { className: string; fetchPriority?: "auto" | "high" | "low" }) {
  return (
    <span className={`relative block shrink-0 overflow-hidden ${className}`} aria-hidden="true">
      <Image
        src="/brand/tlora-logo.png"
        alt=""
        width={1536}
        height={1024}
        fetchPriority={fetchPriority}
        loading={fetchPriority === "high" ? "eager" : "lazy"}
        sizes="(min-width: 1024px) 150px, (min-width: 640px) 132px, 116px"
        className="absolute left-1/2 top-1/2 h-[240%] w-auto max-w-none -translate-x-1/2 -translate-y-1/2 object-contain"
      />
    </span>
  );
}

export type SiteContact = { siteName?: string; description?: string; email?: string; phone?: string; address?: string; facebookUrl?: string; facebook_url?: string; zalo?: string; zalo_phone?: string; googleMapsEmbed?: string };

function externalUrl(value: string) {
  if (!value) return "";
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

function zaloUrl(value: string) {
  if (!value) return "";
  if (/^https?:\/\//i.test(value)) return value;
  const phone = value.replace(/\D/g, "");
  return phone ? `https://zalo.me/${phone}` : "";
}

function navIcon(href: string) {
  if (href.includes("dich-vu")) return Orbit;
  if (href.includes("bang-gia")) return BadgeDollarSign;
  if (href.includes("thue-trang-phuc")) return ShoppingBag;
  if (href.includes("album")) return Images;
  if (href.includes("tin-tuc")) return Newspaper;
  return Camera;
}

export function SiteHeader({ navItems = defaultNav, contact, rentalEnabled = true }: { navItems?: Array<{ href: string; label: string }>; contact?: SiteContact; rentalEnabled?: boolean }) {
  const pathname = usePathname();
  const [pastHero, setPastHero] = useState(false);
  const isHome = pathname === "/";
  const mobileNavPaths = ["/dich-vu", "/bang-gia", "/thue-trang-phuc", "/album-concept", "/tin-tuc"];
  const mobileShortLabel = (href: string, label: string) => {
    if (href === "/dich-vu") return "Dịch vụ";
    if (href === "/thue-trang-phuc") return "Trang phục";
    if (href === "/album-concept") return "Concept";
    return label;
  };
  const mobileNavItems = mobileNavPaths.flatMap((href) => {
    if (href === "/thue-trang-phuc" && !rentalEnabled) return [];
    const item = navItems.find((candidate) => candidate.href === href) ?? defaultNav.find((candidate) => candidate.href === href);
    if (!item) return [];
    return [{ ...item, label: mobileShortLabel(href, item.label) }];
  });
  const isRouteActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`));

  useEffect(() => {
    if (!isHome) return;
    const hero = document.querySelector("#home-hero");
    if (!hero) return;
    const observer = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0.88 });
    observer.observe(hero);
    return () => observer.disconnect();
  }, [isHome]);

  return (
    <>
    <header className={`${isHome ? "fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,box-shadow] duration-300" : "sticky top-0 z-40 border-b border-white/10 bg-[#07080a]/90 shadow-[0_8px_32px_rgba(0,0,0,.35)] backdrop-blur-2xl"} ${isHome && pastHero ? "border-b border-white/10 bg-[#08090b]/90 shadow-[0_8px_32px_rgba(0,0,0,.4)] backdrop-blur-2xl" : isHome ? "border-b border-transparent bg-linear-to-b from-[#07080a]/75 via-[#07080a]/30 to-transparent" : ""}`}>
      <div className={`mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8 ${isHome && pastHero ? "py-2" : "py-2.5 sm:py-3"}`}>
        <Link href="/" className="flex shrink-0 items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d88e]" aria-label="Decaz Agency — Trang chủ">
          <BrandLogo fetchPriority="high" className="h-10 w-[112px] sm:h-12 sm:w-[132px] lg:h-13 lg:w-[146px]" />
        </Link>
        <nav className="hidden items-center gap-1 text-sm font-medium text-[#cbc0b0] lg:flex" aria-label="Điều hướng chính">
          {navItems.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                data-cms-preview-navigation
                aria-current={active ? "page" : undefined}
                className={`relative rounded-md px-3.5 py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f3d88e] ${
                  active ? "text-[#f8f5ee] font-semibold" : "text-[#cbc0b0] hover:bg-white/[.05] hover:text-[#f3d88e]"
                }`}
              >
                {item.label}
                {active && <span aria-hidden="true" className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-[#d8b766]" />}
              </Link>
            );
          })}
        </nav>
        <div className="flex items-center gap-2">
          {rentalEnabled && <RentalCartButton />}
          {pathname !== "/bang-gia" && (
            <Link href="/bang-gia" className="home-button-primary min-h-10 whitespace-nowrap px-3.5 text-xs sm:min-h-10 sm:px-4 sm:text-sm lg:min-h-11 lg:px-5">
              Đặt lịch <ArrowRight className="hidden min-[380px]:block" size={14} aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
    </header>
    <ContactDock contact={contact} />
    <nav
      id="mobile-site-navigation"
      className="fixed inset-x-3 bottom-3 z-[60] overflow-hidden rounded-2xl border border-white/12 bg-[#101115]/92 px-1.5 pt-1.5 text-[#cbc0b0] shadow-[0_14px_44px_rgba(0,0,0,.72),inset_0_1px_0_rgba(255,255,255,.06)] backdrop-blur-2xl lg:hidden"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${Math.max(1, mobileNavItems.length)}, minmax(0, 1fr))`,
        paddingBottom: "max(6px, env(safe-area-inset-bottom))",
      }}
      aria-label="Điều hướng mobile"
    >
      {mobileNavItems.map((item) => {
        const Icon = navIcon(item.href);
        const active = isRouteActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            data-cms-preview-navigation
            aria-current={active ? "page" : undefined}
            className={`relative flex min-h-[58px] min-w-0 flex-col items-center justify-center gap-1 rounded-xl px-1 py-1.5 text-center text-[11px] font-medium transition-all duration-200 active:scale-[.95] ${
              active
                ? "bg-[#d8b766]/16 font-semibold text-[#f3d88e] ring-1 ring-inset ring-[#d8b766]/30"
                : "text-[#cbc0b0]/85 hover:bg-white/[.05] hover:text-[#f8f5ee]"
            }`}
          >
            <Icon size={19} strokeWidth={active ? 2.3 : 1.75} aria-hidden="true" />
            <span className="w-full truncate leading-tight">{item.label}</span>
          </Link>
        );
      })}
    </nav>
    </>
  );
}

function ContactDock({ contact }: { contact?: SiteContact }) {
  const [open, setOpen] = useState(false);
  const phone = contact?.phone?.trim() || "";
  const facebook = externalUrl((contact?.facebookUrl || contact?.facebook_url || "").trim());
  const zalo = zaloUrl((contact?.zalo || contact?.zalo_phone || "").trim());
  if (!phone && !facebook && !zalo) return null;

  return (
    <div className="fixed bottom-[88px] right-3.5 z-[55] flex flex-col items-end gap-2 lg:bottom-6 lg:right-5" aria-label="Liên hệ nhanh">
      <div className={`flex flex-col items-end gap-2 transition-all duration-200 ${open ? "pointer-events-auto translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0 lg:pointer-events-auto lg:translate-y-0 lg:opacity-100"}`}>
        {facebook && (
          <a
            href={facebook}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
            className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[#101115]/92 px-3.5 text-xs font-semibold text-[#f8f5ee] shadow-[0_10px_30px_rgba(0,0,0,.55)] backdrop-blur-xl transition hover:border-[#d8b766]/60 hover:text-[#f3d88e] lg:size-11 lg:justify-center lg:px-0"
          >
            <span className="grid size-6 place-items-center rounded-full bg-[#1877f2] text-xs font-black text-white lg:size-7 lg:text-sm">f</span>
            <span className="lg:hidden">Facebook</span>
          </a>
        )}
        {zalo && (
          <a
            href={zalo}
            target="_blank"
            rel="noreferrer"
            aria-label="Zalo OA"
            className="flex h-11 items-center gap-2 rounded-full border border-white/15 bg-[#101115]/92 px-3.5 text-xs font-semibold text-[#f8f5ee] shadow-[0_10px_30px_rgba(0,0,0,.55)] backdrop-blur-xl transition hover:border-[#d8b766]/60 hover:text-[#f3d88e] lg:size-11 lg:justify-center lg:px-0"
          >
            <span className="grid size-6 place-items-center rounded-full bg-[#0068ff] text-[9px] font-black text-white lg:size-7 lg:text-[10px]">Zalo</span>
            <span className="lg:hidden">Nhắn Zalo</span>
          </a>
        )}
        {phone && (
          <a
            href={`tel:${phone.replace(/[^\d+]/g, "")}`}
            aria-label={`Gọi hotline ${phone}`}
            className="flex h-11 items-center gap-2 rounded-full border border-[#d8b766]/50 bg-[#d8b766] px-3.5 text-xs font-bold text-[#07080a] shadow-[0_10px_30px_rgba(0,0,0,.55)] transition hover:bg-[#f3d88e] lg:size-11 lg:justify-center lg:px-0"
          >
            <Phone size={16} aria-hidden="true" />
            <span className="lg:hidden">Gọi ngay</span>
          </a>
        )}
      </div>

      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        aria-expanded={open}
        aria-label={open ? "Đóng liên hệ nhanh" : "Mở liên hệ nhanh"}
        className={`grid size-12 place-items-center rounded-full border shadow-[0_12px_32px_rgba(0,0,0,.6)] backdrop-blur-xl transition-all duration-200 active:scale-95 lg:hidden ${
          open
            ? "border-white/15 bg-[#1c1813] text-[#f8f5ee]"
            : "border-[#f3d88e]/45 bg-[#d8b766] text-[#07080a]"
        }`}
      >
        {open ? <X size={20} aria-hidden="true" /> : <MessageCircle size={20} aria-hidden="true" />}
      </button>
    </div>
  );
}

function EcosystemFooterLinks({ home = false }: { home?: boolean }) {
  return (
    <nav aria-label="Hệ sinh thái TL" className={home ? "text-sm leading-7" : "text-sm text-zinc-400"}>
      <p className={home ? "home-eyebrow" : "font-semibold text-white"}>HỆ SINH THÁI TL</p>
      <div className="mt-3 flex flex-col items-start gap-1">
        <Link href="/dich-vu?linh-vuc=media" className="transition hover:text-[#f3d88e]">TL Media</Link>
        <Link href="/dich-vu?linh-vuc=studio" className="transition hover:text-[#f3d88e]">Decaz Agency</Link>
        <Link href="/dich-vu?linh-vuc=academy" className="transition hover:text-[#f3d88e]">TL Academy</Link>
      </div>
    </nav>
  );
}

export function SiteFooter({ contact }: { contact?: SiteContact }) {
  const pathname = usePathname();
  const isDangKy = pathname === "/dang-ky" || pathname === "/dang-ky-studio";
  const isMinimalFooter = pathname === "/dang-ky" || pathname === "/dang-ky-studio" || pathname === "/dang-nhap";

  if (isMinimalFooter) {
    return (
      <footer className="border-t border-white/10 bg-[#07080a] py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} {isDangKy ? "Decaz Agency OS" : contact?.siteName || "Decaz Agency"}. Bảo lưu mọi quyền.</p>
          <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Liên kết pháp lý">
            <Link href="/chinh-sach-bao-mat" className="transition hover:text-[#f3d88e]">
              Chính sách bảo mật
            </Link>
            <Link href="/dieu-khoan-dich-vu" className="transition hover:text-[#f3d88e]">
              Điều khoản dịch vụ
            </Link>
          </nav>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-white/10 bg-[#08090b] text-[#aaa297]">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-[1.2fr_.75fr_.75fr_1fr] lg:px-10 lg:py-20">
        <div>
          <BrandLogo className="h-16 w-[170px]" />
          <p className="mt-5 max-w-md text-sm leading-7">{contact?.description || "Nơi cá tính trở thành nghệ thuật, với album khách hàng, chọn ảnh trực tuyến và quy trình retouch rõ ràng."}</p>
        </div>
        <div className="text-sm leading-7">
          <p className="home-eyebrow">Liên hệ</p>
          <p className="mt-4 text-[#f5f1e8]">{contact?.email || "contact@decazagency.vn"}</p>
          <p className="text-[#f5f1e8]">{contact?.phone || "0901 234 567"}</p>
          {contact?.address && <p className="mt-2">{contact.address}</p>}
        </div>
        <EcosystemFooterLinks home />
        <div>
          <p className="home-eyebrow mb-3">Vị trí studio</p>
          <div className="overflow-hidden rounded-xl border border-white/10">
            <iframe
              src={contact?.googleMapsEmbed || "https://www.google.com/maps/embed?pb=!1m14!1m12!1m3!1d233.61668559396074!2d106.31679097323517!3d20.470656370154337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!5e0!3m2!1svi!2s!4v1784346049212!5m2!1svi!2s"}
              width="100%"
              height="180"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              title="Bản đồ Decaz Agency"
            />
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-4 border-t border-white/10 px-5 pb-28 pt-5 text-xs sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10 lg:pb-6">
        <p>© {new Date().getFullYear()} {contact?.siteName || "Decaz Agency"}. Bảo lưu mọi quyền.</p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2" aria-label="Liên kết pháp lý">
          <Link href="/chinh-sach-bao-mat" className="transition hover:text-[#f3d88e]">Chính sách bảo mật</Link>
          <Link href="/dieu-khoan-dich-vu" className="transition hover:text-[#f3d88e]">Điều khoản dịch vụ</Link>
        </nav>
      </div>
    </footer>
  );
}
