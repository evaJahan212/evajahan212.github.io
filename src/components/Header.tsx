"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Sun, Moon, Menu, X, ArrowUpRight } from "lucide-react";
const nav = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "Journey",
  "Games",
  "Contact",
];
export function Header() {
  const path = usePathname(),
    [active, setActive] = useState("Home"),
    [open, setOpen] = useState(false),
    trigger = useRef<HTMLButtonElement>(null),
    bar = useRef<HTMLDivElement>(null);
  useEffect(() => {
    function update() {
      const height = document.documentElement.scrollHeight - innerHeight;
      if (bar.current)
        bar.current.style.transform =
          "scaleX(" + scrollY / Math.max(1, height) + ")";
      setActive(
        path !== "/"
          ? "Projects"
          : scrollY >= height - 2
            ? "Contact"
            : nav
                .filter(
                  (n) =>
                    (document
                      .getElementById(n.toLowerCase())
                      ?.getBoundingClientRect().top ?? Infinity) <=
                    innerHeight * 0.36,
                )
                .pop() || "Home",
      );
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape" && open) {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    function magnet(e: PointerEvent) {
      if (e.pointerType !== "mouse" || !(e.target instanceof Element)) return;
      const button = e.target.closest<HTMLElement>(".btn");
      if (!button) return;
      const rect = button.getBoundingClientRect();
      button.style.setProperty(
        "--shift",
        ((e.clientX - rect.left) / rect.width - 0.5) * 7 + "px",
      );
    }
    document.addEventListener("pointermove", magnet);
    update();
    window.addEventListener("scroll", update);
    window.addEventListener("resize", update);
    window.addEventListener("keydown", escape);
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      document.removeEventListener("pointermove", magnet);
      observer.disconnect();
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("keydown", escape);
    };
  }, [path, open]);
  return (
    <header
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap flex items-center justify-between">
        <Link className="logo" href="/#home" onClick={() => setOpen(false)}>
          EJ<span>.</span>
        </Link>
        <button
          className="theme"
          aria-label="Toggle color theme"
          onClick={() => {
            const root = document.documentElement;
            root.dataset.theme =
              root.dataset.theme === "light" ? "dark" : "light";
            try {
              localStorage.setItem("theme", root.dataset.theme);
            } catch {}
          }}
        >
          <Sun />
          <Moon />
        </button>
        <button
          ref={trigger}
          className="mobile"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="nav"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="nav" className={open ? "open" : ""}>
          {nav.map((n) => (
            <Link
              key={n}
              href={"/#" + n.toLowerCase()}
              aria-current={active === n ? "location" : undefined}
              onClick={() => setOpen(false)}
            >
              {n}
              {n === "Contact" && <ArrowUpRight />}
            </Link>
          ))}
        </nav>
      </div>
      <div ref={bar} className="progress" />
    </header>
  );
}
