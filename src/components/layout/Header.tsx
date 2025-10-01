"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight, Menu, X } from "lucide-react";

import { cn } from "@/lib/utils";

type NavigationLink = {
  name: string;
  href: string;
  target?: "_blank";
};

type NavigationTab = {
  name: string;
  items: NavigationLink[];
};

type NavigationItem = NavigationLink & {
  megaMenu?: boolean;
  tabs?: NavigationTab[];
  children?: NavigationLink[];
};

const navigation: NavigationItem[] = [
  {
    name: "Business Setup",
    href: "#",
    megaMenu: true,
    tabs: [
      {
        name: "Business Setup",
        items: [
          { name: "Overview", href: "/business-setup/" },
          { name: "Why Choose Us", href: "/business-setup/why-choose-us/" },
        ],
      },
      {
        name: "Free Zone Business Setup",
        items: [
          { name: "Free Zone Guide", href: "/free-zone-business-setup/" },
          {
            name: "Top Free Zones",
            href: "/free-zone-business-setup/top-zones/",
          },
        ],
      },
      {
        name: "Mainland Business Setup",
        items: [
          { name: "Mainland Guide", href: "/mainland-business-setup/" },
          {
            name: "Licensing Options",
            href: "/mainland-business-setup/licensing-options/",
          },
        ],
      },
    ],
  },
  { name: "Golden Visa", href: "/golden-visa/" },
  {
    name: "Support Services",
    href: "#",
    children: [
      {
        name: "Dedicated PRO",
        href: "/focus-on-growth-we-handle-the-paperwork/",
      },
      {
        name: "ISO Certification",
        href: "/iso-certification-services-in-the-uae/",
      },
      {
        name: "Trademark & Copyright Registration",
        href: "/brand-and-intellectual-property/",
      },
      { name: "Corporate Tax", href: "/corporate-tax-expert-guidance-uae/" },
      {
        name: "Comprehensive Tax & Accounting",
        href: "/tax-and-accounting-services-in-uae/",
      },
      {
        name: "Branding & Marketing",
        href: "/online-presence-branding-marketing-support/",
      },
      {
        name: "Regulatory & Compliance Management",
        href: "/legal-and-compliance-obligation/",
      },
      { name: "Bank Accounts UAE", href: "/bank-accounts-uae/" },
    ],
  },
  {
    name: "Knowledge Centre",
    href: "#",
    children: [
      { name: "Blog", href: "/blog/" },
      { name: "About G12", href: "/about-us/" },
      { name: "Refer & Earn", href: "/referral/" },
      { name: "Why Dubai", href: "/why-dubai/" },
      { name: "Ask Launch Grow", href: "/ask-launch-grow/" },
      {
        name: "AI Cost Calculator",
        href: "https://aiquote.g12.ae/",
        target: "_blank",
      },
    ],
  },
  { name: "Contact", href: "/contact/" },
];

const normalizePath = (path: string | null | undefined) => {
  if (!path) return "/";
  if (path === "/") return "/";
  return path.replace(/\/+$/, "") || "/";
};

const isInternalLink = (href: string) => href.startsWith("/");

const getDefaultMegaTab = (item: NavigationItem) => item.tabs?.[0]?.name ?? "";

export default function Header() {
  const pathname = usePathname();
  const [hideTopBar, setHideTopBar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [megaTabs, setMegaTabs] = useState<Record<string, string>>({});
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>(
    {}
  );

  const normalizedPathname = normalizePath(pathname);

  useEffect(() => {
    const handleScroll = () => {
      if (pathname === "/") {
        setHideTopBar(window.scrollY > 50);
      }
    };

    if (pathname !== "/") {
      setHideTopBar(false);
    }

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenMenu(null);
  }, [pathname]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleOpenMenu = (item: NavigationItem) => {
    setOpenMenu(item.name);
    if (item.megaMenu && item.tabs?.length) {
      setMegaTabs((prev) => ({
        ...prev,
        [item.name]: prev[item.name] ?? getDefaultMegaTab(item),
      }));
    }
  };

  const handleCloseMenu = () => {
    setOpenMenu(null);
  };

  const toggleMobileSection = (name: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [name]: !prev[name],
    }));
  };

  const isDesktopItemActive = (item: NavigationItem) => {
    const selfActive = isInternalLink(item.href)
      ? normalizePath(item.href) === normalizedPathname
      : false;

    if (selfActive) return true;

    const flatChildren: NavigationLink[] = [
      ...(item.children ?? []),
      ...(item.tabs?.flatMap((tab) => tab.items) ?? []),
    ];

    return flatChildren.some((child) =>
      isInternalLink(child.href)
        ? normalizePath(child.href) === normalizedPathname
        : false
    );
  };

  const renderLink = (
    link: NavigationLink,
    opts?: { className?: string; onClick?: () => void }
  ) => {
    const { className, onClick } = opts ?? {};
    const props =
      link.target === "_blank"
        ? { target: "_blank", rel: "noopener noreferrer" }
        : {};

    return (
      <Link
        key={`${link.name}-${link.href}`}
        href={link.href}
        className={className}
        {...props}
        onClick={onClick}
      >
        {link.name}
      </Link>
    );
  };

  const isStickyHeader = pathname === "/";
  const baseHeaderClasses = "bg-transparent transition-all duration-300";
  const shouldApplyStickyStyles = isStickyHeader && hideTopBar;
  const positionClasses = isStickyHeader
    ? shouldApplyStickyStyles
      ? "sticky top-0 z-50"
      : "relative"
    : "relative";
  const navWrapperClasses = cn(
    "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 transition-all duration-700",
    shouldApplyStickyStyles &&
      "w-[80%] bg-[rgb(0_0_0_/_45%)] backdrop-blur-[12px] shadow-[0_0_2px_0_rgba(0,0,0,0.2)] rounded-[6px] !px-3 mt-2"
  );
  const logoWidth = shouldApplyStickyStyles ? 100 : 130;
  const logoHeight = shouldApplyStickyStyles ? 50 : 70;

  return (
    <>
      <header className={cn(baseHeaderClasses, positionClasses)}>
        <div
          className={cn(
            "bg-transparent transition-all duration-300 overflow-hidden border-b border-gray-200",
            pathname === "/" && hideTopBar
              ? "max-h-0 opacity-0"
              : "max-h-12 opacity-100"
          )}
          aria-hidden={pathname === "/" && hideTopBar}
        >
          <Link
            href="/"
            className="flex justify-center items-center gap-2 py-2"
          >
            <svg
              version="1.2"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 1000 870"
              width="22"
              height="22"
              className="text-black p-1 bg-g12-primary rounded-full animate-tada"
            >
              <path
                id="Layer copy"
                className="s0"
                fill="currentColor"
                d="m88.3 1c0.4 0.6 2.6 3.3 4.7 5.9 15.3 18.2 26.8 47.8 33 85.1 4.1 24.5 4.3 32.2 4.3 125.6v87h-41.8c-38.2 0-42.6-0.2-50.1-1.7-11.8-2.5-24-9.2-32.2-17.8-6.5-6.9-6.3-7.3-5.9 13.6 0.5 17.3 0.7 19.2 3.2 28.6 4 14.9 9.5 26 17.8 35.9 11.3 13.6 22.8 21.2 39.2 26.3 3.5 1 10.9 1.4 37.1 1.6l32.7 0.5v43.3 43.4l-46.1-0.3-46.3-0.3-8-3.2c-9.5-3.8-13.8-6.6-23.1-14.9l-6.8-6.1 0.4 19.1c0.5 17.7 0.6 19.7 3.1 28.7 8.7 31.8 29.7 54.5 57.4 61.9 6.9 1.9 9.6 2 38.5 2.4l30.9 0.4v89.6c0 54.1-0.3 94-0.8 100.8-0.5 6.2-2.1 17.8-3.5 25.9-6.5 37.3-18.2 65.4-35 83.6l-3.4 3.7h169.1c101.1 0 176.7-0.4 187.8-0.9 19.5-1 63-5.3 72.8-7.4 3.1-0.6 8.9-1.5 12.7-2.1 8.1-1.2 21.5-4 40.8-8.9 27.2-6.8 52-15.3 76.3-26.1 7.6-3.4 29.4-14.5 35.2-18 3.1-1.8 6.8-4 8.2-4.7 3.9-2.1 10.4-6.3 19.9-13.1 4.7-3.4 9.4-6.7 10.4-7.4 4.2-2.8 18.7-14.9 25.3-21 25.1-23.1 46.1-48.8 62.4-76.3 2.3-4 5.3-9 6.6-11.1 3.3-5.6 16.9-33.6 18.2-37.8 0.6-1.9 1.4-3.9 1.8-4.3 2.6-3.4 17.6-50.6 19.4-60.9 0.6-3.3 0.9-3.8 3.4-4.3 1.6-0.3 24.9-0.3 51.8-0.1 53.8 0.4 53.8 0.4 65.7 5.9 6.7 3.1 8.7 4.5 16.1 11.2 9.7 8.7 8.8 10.1 8.2-11.7-0.4-12.8-0.9-20.7-1.8-23.9-3.4-12.3-4.2-14.9-7.2-21.1-9.8-21.4-26.2-36.7-47.2-44l-8.2-3-33.4-0.4-33.3-0.5 0.4-11.7c0.4-15.4 0.4-45.9-0.1-61.6l-0.4-12.6 44.6-0.2c38.2-0.2 45.3 0 49.5 1.1 12.6 3.5 21.1 8.3 31.5 17.8l5.8 5.4v-14.8c0-17.6-0.9-25.4-4.5-37-7.1-23.5-21.1-41-41.1-51.8-13-7-13.8-7.2-58.5-7.5-26.2-0.2-39.9-0.6-40.6-1.2-0.6-0.6-1.1-1.6-1.1-2.4 0-0.8-1.5-7.1-3.5-13.9-23.4-82.7-67.1-148.4-131-197.1-8.7-6.7-30-20.8-38.6-25.6-3.3-1.9-6.9-3.9-7.8-4.5-4.2-2.3-28.3-14.1-34.3-16.6-3.6-1.6-8.3-3.6-10.4-4.4-35.3-15.3-94.5-29.8-139.7-34.3-7.4-0.7-17.2-1.8-21.7-2.2-20.4-2.3-48.7-2.6-209.4-2.6-135.8 0-169.9 0.3-169.4 1zm330.7 43.3c33.8 2 54.6 4.6 78.9 10.5 74.2 17.6 126.4 54.8 164.3 117 3.5 5.8 18.3 36 20.5 42.1 10.5 28.3 15.6 45.1 20.1 67.3 1.1 5.4 2.6 12.6 3.3 16 0.7 3.3 1 6.4 0.7 6.7-0.5 0.4-100.9 0.6-223.3 0.5l-222.5-0.2-0.3-128.5c-0.1-70.6 0-129.3 0.3-130.4l0.4-1.9h71.1c39 0 78 0.4 86.5 0.9zm297.5 350.3c0.7 4.3 0.7 77.3 0 80.9l-0.6 2.7-227.5-0.2-227.4-0.3-0.2-42.4c-0.2-23.3 0-42.7 0.2-43.1 0.3-0.5 97.2-0.8 227.7-0.8h227.2zm-10.2 171.7c0.5 1.5-1.9 13.8-6.8 33.8-5.6 22.5-13.2 45.2-20.9 62-3.8 8.6-13.3 27.2-15.6 30.7-1.1 1.6-4.3 6.7-7.1 11.2-18 28.2-43.7 53.9-73 72.9-10.7 6.8-32.7 18.4-38.6 20.2-1.2 0.3-2.5 0.9-3 1.3-0.7 0.6-9.8 4-20.4 7.8-19.5 6.9-56.6 14.4-86.4 17.5-19.3 1.9-22.4 2-96.7 2h-76.9v-129.7-129.8l220.9-0.4c121.5-0.2 221.6-0.5 222.4-0.7 0.9-0.1 1.8 0.5 2.1 1.2z"
              ></path>
            </svg>
            <p className="text-center text-sm font-medium tracking-wide">
              Earn up to 5K AED!
            </p>
          </Link>
        </div>

        <nav className={navWrapperClasses} aria-label="Top">
          <div className="flex w-full items-center justify-between py-3">
            <div className="flex items-center">
              <Link href="/" className="flex items-center">
                <Image
                  src="/image/logo.svg"
                  alt="G12 Logo"
                  width={logoWidth}
                  height={logoHeight}
                  className={cn(
                    "h-auto transition-all duration-300",
                    shouldApplyStickyStyles ? "w-[100px]" : "w-[130px]"
                  )}
                />
              </Link>
            </div>

            <div className="hidden lg:flex items-center space-x-6">
              {navigation.map((item) => {
                const hasMegaMenu = Boolean(item.megaMenu && item.tabs?.length);
                const hasDropdown = Boolean(item.children?.length);
                const isActive = isDesktopItemActive(item);

                if (!hasMegaMenu && !hasDropdown) {
                  return renderLink(item, {
                    className: cn(
                      "text-base font-medium transition-colors",
                      isActive
                        ? "text-g12-primary"
                        : "text-gray-900 hover:text-g12-primary"
                    ),
                  });
                }

                const tabKey = megaTabs[item.name] ?? getDefaultMegaTab(item);
                const activeTab = item.tabs?.find((tab) => tab.name === tabKey);
                const isMenuOpen = openMenu === item.name;

                return (
                  <div
                    key={item.name}
                    className="relative"
                    onMouseEnter={() => handleOpenMenu(item)}
                    onMouseLeave={handleCloseMenu}
                    onFocus={() => handleOpenMenu(item)}
                    onBlur={handleCloseMenu}
                  >
                    <button
                      type="button"
                      className={cn(
                        "inline-flex items-center gap-1 text-base font-medium transition-colors",
                        isActive
                          ? "text-g12-primary"
                          : "text-gray-900 hover:text-g12-primary"
                      )}
                    >
                      {item.name}
                      <ChevronDown
                        className={cn(
                          "h-4 w-4 transition-transform",
                          isMenuOpen && "rotate-180"
                        )}
                      />
                    </button>

                    {hasMegaMenu && (
                      <div
                        className={cn(
                          "absolute left-1/2 top-full mt-4 w-[720px] max-w-[85vw] -translate-x-1/2 rounded-3xl bg-white shadow-xl ring-1 ring-black/5 transition-all duration-200",
                          isMenuOpen
                            ? "visible opacity-100 translate-y-0"
                            : "invisible opacity-0 -translate-y-3 pointer-events-none"
                        )}
                      >
                        <div className="grid grid-cols-12 gap-6 p-6">
                          <div className="col-span-4 border-r border-gray-100 pr-4">
                            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                              Explore
                            </p>
                            <div className="space-y-2">
                              {item.tabs?.map((tab) => (
                                <button
                                  key={tab.name}
                                  type="button"
                                  className={cn(
                                    "w-full text-left rounded-xl px-4 py-3 text-sm font-semibold transition-colors",
                                    tab.name === tabKey
                                      ? "bg-g12-primary/10 text-g12-primary"
                                      : "text-gray-600 hover:bg-gray-50"
                                  )}
                                  onMouseEnter={() =>
                                    setMegaTabs((prev) => ({
                                      ...prev,
                                      [item.name]: tab.name,
                                    }))
                                  }
                                  onFocus={() =>
                                    setMegaTabs((prev) => ({
                                      ...prev,
                                      [item.name]: tab.name,
                                    }))
                                  }
                                >
                                  {tab.name}
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="col-span-8">
                            <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">
                              Featured
                            </p>
                            <div className="grid grid-cols-2 gap-4">
                              {activeTab?.items.map((link) => (
                                <div
                                  key={`${link.name}-${link.href}`}
                                  className="group rounded-2xl border border-gray-100 p-4 transition-all hover:-translate-y-1 hover:border-g12-primary/40 hover:shadow-lg"
                                >
                                  {renderLink(link, {
                                    className:
                                      "text-sm font-semibold text-gray-900 transition-colors group-hover:text-g12-primary",
                                  })}
                                  <p className="mt-1 text-xs text-gray-500">
                                    Navigate to learn more about{" "}
                                    {link.name.toLowerCase()}.
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {hasDropdown && !hasMegaMenu && (
                      <div
                        className={cn(
                          "absolute left-1/2 top-full mt-4 w-64 -translate-x-1/2 rounded-2xl bg-white shadow-xl ring-1 ring-black/5 transition-all duration-200",
                          isMenuOpen
                            ? "visible opacity-100 translate-y-0"
                            : "invisible opacity-0 -translate-y-3 pointer-events-none"
                        )}
                      >
                        <div className="p-4 space-y-1">
                          {item.children?.map((child) => (
                            <div
                              key={`${child.name}-${child.href}`}
                              className="group"
                            >
                              {renderLink(child, {
                                className: cn(
                                  "block rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition-colors",
                                  "group-hover:bg-g12-primary/10 group-hover:text-g12-primary"
                                ),
                              })}
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:hidden">
              <button
                type="button"
                className="inline-flex items-center justify-center rounded-full bg-gray-100 p-2 text-gray-700 hover:bg-gray-200"
                onClick={() => setMobileMenuOpen(true)}
              >
                <span className="sr-only">Open main menu</span>
                <Menu className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div
              className="fixed inset-0 z-40 bg-black/30"
              onClick={() => setMobileMenuOpen(false)}
            ></div>
            <div className="fixed inset-y-0 right-0 z-50 w-full max-w-sm overflow-y-auto bg-white px-6 py-6 shadow-xl sm:ring-1 sm:ring-gray-200">
              <div className="flex items-center justify-between">
                <Link
                  href="/"
                  className="flex items-center gap-3"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Image
                    src="/image/logo.svg"
                    alt="G12 Logo"
                    width={110}
                    height={60}
                    className="h-auto w-[110px]"
                  />
                </Link>
                <button
                  type="button"
                  className="rounded-full p-2 text-gray-700 hover:bg-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sr-only">Close menu</span>
                  <X className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6 space-y-4">
                {navigation.map((item) => {
                  const hasMegaMenu = Boolean(
                    item.megaMenu && item.tabs?.length
                  );
                  const hasDropdown = Boolean(item.children?.length);
                  const expanded = mobileExpanded[item.name];

                  if (!hasMegaMenu && !hasDropdown) {
                    return renderLink(item, {
                      className:
                        "block rounded-xl bg-gray-50 px-4 py-3 text-base font-semibold text-gray-700 transition-colors hover:bg-gray-100",
                      onClick: () => setMobileMenuOpen(false),
                    });
                  }

                  return (
                    <div
                      key={item.name}
                      className="rounded-2xl border border-gray-100 p-4"
                    >
                      <button
                        type="button"
                        className="flex w-full items-center justify-between text-left text-base font-semibold text-gray-800"
                        onClick={() => toggleMobileSection(item.name)}
                      >
                        <span>{item.name}</span>
                        <ChevronDown
                          className={cn(
                            "h-5 w-5 transition-transform",
                            expanded && "-rotate-180"
                          )}
                        />
                      </button>

                      <div
                        className={cn(
                          "mt-3 space-y-4",
                          expanded ? "block" : "hidden"
                        )}
                      >
                        {hasMegaMenu && (
                          <div className="space-y-4">
                            {item.tabs?.map((tab) => (
                              <div key={tab.name}>
                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
                                  {tab.name}
                                </p>
                                <div className="mt-2 space-y-2">
                                  {tab.items.map((link) => (
                                    <div
                                      key={`${link.name}-${link.href}`}
                                      className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2"
                                    >
                                      {renderLink(link, {
                                        className:
                                          "text-sm font-medium text-gray-700 hover:text-g12-primary",
                                        onClick: () => setMobileMenuOpen(false),
                                      })}
                                      <ChevronRight className="h-4 w-4 text-gray-400" />
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}

                        {hasDropdown && (
                          <div className="space-y-2">
                            {item.children?.map((child) => (
                              <div
                                key={`${child.name}-${child.href}`}
                                className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2"
                              >
                                {renderLink(child, {
                                  className:
                                    "text-sm font-medium text-gray-700 hover:text-g12-primary",
                                  onClick: () => setMobileMenuOpen(false),
                                })}
                                <ChevronRight className="h-4 w-4 text-gray-400" />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
