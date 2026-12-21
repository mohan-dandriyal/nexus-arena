"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import Brand from "./Brand";
import { HeaderData } from "@/types/template.type";
import { InnerContent } from "@/types/template.type";

const content = InnerContent.Header;

type NavLink = { title: string; href: string };
type NavItem = NavLink & { children?: readonly NavLink[] };

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#04d3f7]";

// Light running along the border: each layer is shorter and brighter than the
// last, and all share the same front edge, which gives a fading tail.
const LINE_WIDTH = 5120;
const LIGHT_GAP = 1300; // px between two lights
const LIGHT_SPEED = "4s"; // time to travel LIGHT_GAP, lower is faster
const LIGHT_LAYERS = [
  { length: 260, width: 1.5, opacity: 0.35 },
  { length: 170, width: 1.5, opacity: 0.6 },
  { length: 90, width: 2, opacity: 1 },
  { length: 110, width: 7, opacity: 0.22 },
];

type BorderLineProps = { notchWidth: number; slope: number; className: string };

function BorderLine({ notchWidth, slope, className }: BorderLineProps) {
  const left = (LINE_WIDTH - notchWidth) / 2;
  const right = left + notchWidth;
  const notch = `L${left + slope} 37H${right - slope}L${right} .5`;
  const line = `M0 .5H${left}${notch}H${LINE_WIDTH}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 top-[48px] z-20 h-[54px] overflow-hidden ${className}`}
    >
      <svg
        width={LINE_WIDTH}
        height={54}
        viewBox={`0 -8 ${LINE_WIDTH} 54`}
        fill="none"
        className="absolute left-1/2 top-0 max-w-none -translate-x-1/2"
      >
        <path d={`M${left} 0V.5${notch}V0Z`} fill="#0a0d12" />
        <path d={line} stroke="#0e6a7c" strokeWidth="1.25" />
        <g className="motion-reduce:hidden" stroke="#04d3f7" strokeLinejoin="round">
          {LIGHT_LAYERS.map(({ length, width, opacity }) => (
            <path
              key={length}
              d={line}
              strokeWidth={width}
              strokeOpacity={opacity}
              strokeDasharray={`${length} ${LIGHT_GAP - length}`}
            >
              <animate
                attributeName="stroke-dashoffset"
                from={length}
                to={length - LIGHT_GAP}
                dur={LIGHT_SPEED}
                repeatCount="indefinite"
              />
            </path>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  const close = () => {
    setOpenPath(null);
    setOpenSubmenu(null);
    // Desktop dropdowns stay open while focused, so release the clicked link.
    if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
  };

  // First half of the nav sits left of the logo, second half right of it.
  const nav: readonly NavItem[] = HeaderData.nav;
  const middle = Math.ceil(nav.length / 2);
  const groups = [nav.slice(0, middle), nav.slice(middle)];

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  return (
    <header className="absolute inset-x-0 top-0 z-50 text-white [font-family:var(--font-orbitron)]">
      {/* Top bar */}
      <div className="relative h-[57px] border-t border-[#0e6a7c] bg-[#0a0d12]">
        <div className="shell flex h-full items-center justify-end">
          <button
            className={`inline-flex cursor-pointer p-2 text-white xl:hidden ${focusRing}`}
            type="button"
            aria-label={open ? content.close : content.open}
            aria-controls="main-menu"
            aria-expanded={open}
            onClick={() => (open ? close() : setOpenPath(pathname))}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Border line and notch shape */}
      <BorderLine notchWidth={220} slope={20} className="xl:hidden" />
      <BorderLine notchWidth={312} slope={28} className="hidden xl:block" />

      {/* Logo */}
      <div className="pointer-events-none absolute left-1/2 top-0 z-20 h-[94px] w-[220px] -translate-x-1/2 xl:w-[312px]">
        <div className="relative flex h-full items-center justify-center px-[26px] xl:px-[34px] [&>*]:pointer-events-auto">
          <Brand />
        </div>
      </div>

      {/* Navigation */}
      <nav
        id="main-menu"
        aria-label={content.navigation}
        className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"} border-b border-[#0e6a7c] bg-[#0a0d12] xl:visible xl:block xl:border-b-0 xl:opacity-100 xl:transition-none xl:bg-transparent xl:bg-[linear-gradient(rgba(10,13,18,0.75),transparent)]`}
      >
        {/* Clips the menu while it slides, scrolls when it is taller than the screen */}
        <div className="max-h-[calc(100dvh-57px)] min-h-0 overflow-y-auto overscroll-contain xl:max-h-none xl:overflow-visible">
          <div className="shell pb-6 pt-[52px] xl:grid xl:min-h-[80px] xl:grid-cols-[minmax(0,1fr)_312px_minmax(0,1fr)] xl:items-center xl:py-0">
            {groups.map((group, index) => (
              <ul
                className={`xl:row-start-1 xl:flex xl:gap-[clamp(16px,2.2vw,48px)] ${index === 0 ? "xl:col-start-1" : "xl:col-start-3 xl:justify-end"}`}
                key={index}
              >
                {group.map((item, itemIndex) => {
                  const children = item.children ?? [];
                  const active = isActive(item.href) || children.some(child => isActive(child.href));
                  const alignRight = index === 1 && itemIndex >= group.length - 2;
                  const expanded = openSubmenu === item.title;
                  const submenuId = `submenu-${index}-${itemIndex}`;

                  return (
                    <li
                      className="group/item relative border-b border-white/10 xl:border-b-0"
                      key={item.title}
                    >
                      <Link
                        href={item.href}
                        aria-current={pathname === item.href ? "page" : undefined}
                        onClick={close}
                        className={`flex items-center gap-2 whitespace-nowrap py-4 text-[17px] font-medium transition-colors hover:text-[#04d3f7] xl:py-3 xl:text-[clamp(15px,1.15vw,21px)] xl:group-focus-within/item:text-[#04d3f7] ${active ? "text-[#04d3f7]" : "text-white"} ${focusRing}`}
                      >
                        {item.title}
                        {children.length ? (
                          <ChevronDown
                            size={18}
                            aria-hidden="true"
                            className="hidden transition-transform group-focus-within/item:rotate-180 group-hover/item:rotate-180 xl:block"
                          />
                        ) : null}
                      </Link>

                      {/* Tap target for the submenu on phones and tablets */}
                      {children.length ? (
                        <button
                          type="button"
                          aria-label={`${expanded ? content.hide : content.show} ${item.title} ${content.submenu}`}
                          aria-controls={submenuId}
                          aria-expanded={expanded}
                          onClick={() => setOpenSubmenu(expanded ? null : item.title)}
                          className="absolute right-0 top-1 flex h-12 w-12 cursor-pointer items-center justify-center text-white focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#04d3f7] xl:hidden"
                        >
                          <ChevronDown
                            size={20}
                            aria-hidden="true"
                            className={`transition-transform ${expanded ? "rotate-180" : ""}`}
                          />
                        </button>
                      ) : null}

                      {children.length ? (
                        <div
                          id={submenuId}
                          className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out motion-reduce:transition-none ${expanded ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"} xl:contents`}
                        >
                          <ul
                            className={`nx-dropdown min-h-0 overflow-hidden xl:invisible xl:absolute xl:top-full xl:translate-y-2 xl:opacity-0 xl:transition-all xl:duration-200 xl:group-focus-within/item:visible xl:group-focus-within/item:translate-y-0 xl:group-focus-within/item:opacity-100 xl:group-hover/item:visible xl:group-hover/item:translate-y-0 xl:group-hover/item:opacity-100 ${alignRight ? "xl:right-0" : "xl:left-0"}`}
                          >
                            {children.map(child => (
                              <li key={child.href}>
                                <Link
                                  href={child.href}
                                  onClick={close}
                                  aria-current={pathname === child.href ? "page" : undefined}
                                >
                                  {child.title}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
