import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Menu,
  X,
} from "lucide-react";

import logo from "../assets/image.png";

import Container from "./Container";
import useActiveSection from "../hooks/useActiveSection";

const navItems = [
  {
    label: "Services",
    href: "#services",
    id: "services",
  },
  {
    label: "Work",
    href: "#work",
    id: "work",
  },
  {
    label: "Process",
    href: "#process",
    id: "process",
  },
  {
    label: "About",
    href: "#why-tcongs",
    id: "why-tcongs",
  },
  {
    label: "Contact",
    href: "#contact",
    id: "contact",
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] =
    useState(false);

  const activeSection =
    useActiveSection(
      navItems.map((item) => item.id)
    );

  return (
    <>
      <header
        className="
          premium-navbar
          fixed
          left-0
          right-0
          top-0
          z-[1000]
        "
      >
        <Container>
          <div
            className="
              flex
              h-[92px]
              items-center
              justify-between
            "
          >
            {/* BRAND */}

            <a
              href="#home"
              aria-label="Tcongs home"
              className="
                premium-brand
                relative
                z-10
                flex
                items-center
                gap-3
              "
            >
              <span className="premium-logo-wrap">
                <img
                  src={logo}
                  alt="TCONGS"
                  className="premium-logo-img"
                />
              </span>

              <span
                className="
                  premium-brand-name
                  text-[19px]
                  font-black
                  tracking-[-0.04em]
                  text-[#111111]
                "
              >
                TCONGS
              </span>

              <span className="brand-status-dot" />
            </a>


            {/* DESKTOP NAV */}

            <nav
              className="
                premium-nav-pill
                absolute
                left-1/2
                hidden
                -translate-x-1/2
                items-center
                lg:flex
              "
            >
              {navItems.map((item) => {
                const active =
                  activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    className={`
                      premium-nav-link
                      ${active ? "is-active" : ""}
                    `}
                  >
                    <span>
                      {item.label}
                    </span>

                    {active && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="premium-nav-dot"
                        transition={{
                          type: "spring",
                          stiffness: 400,
                          damping: 30,
                        }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>


            {/* DESKTOP CTA */}

            <a
              href="#contact"
              className="
                premium-nav-cta
                group
                hidden
                lg:inline-flex
              "
            >
              <span>
                Start a project
              </span>

              <span className="premium-nav-cta-icon">
                <ArrowUpRight
                  size={14}
                  strokeWidth={2}
                />
              </span>
            </a>


            {/* MOBILE BUTTON */}

            <button
              type="button"
              aria-label={
                menuOpen
                  ? "Close menu"
                  : "Open menu"
              }
              onClick={() =>
                setMenuOpen((current) => !current)
              }
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-full
                border
                border-black/10
                bg-white/50
                text-black
                backdrop-blur-xl
                lg:hidden
              "
            >
              {menuOpen ? (
                <X size={18} />
              ) : (
                <Menu size={18} />
              )}
            </button>
          </div>
        </Container>
      </header>


      {/* MOBILE MENU */}

      {menuOpen && (
        <motion.div
          initial={{
            opacity: 0,
            y: -15,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: -15,
          }}
          className="
            fixed
            inset-x-4
            top-[88px]
            z-[999]
            rounded-[24px]
            border
            border-black/10
            bg-[#f3f0e9]/95
            p-5
            shadow-[0_25px_80px_rgba(0,0,0,.15)]
            backdrop-blur-2xl
            lg:hidden
          "
        >
          <nav className="flex flex-col">
            {navItems.map((item, index) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() =>
                  setMenuOpen(false)
                }
                className="
                  flex
                  items-center
                  justify-between
                  border-b
                  border-black/10
                  py-5
                  text-xl
                  font-bold
                  tracking-[-0.04em]
                  text-black
                "
              >
                <span>
                  {item.label}
                </span>

                <span
                  className="
                    text-[9px]
                    font-black
                    tracking-[0.1em]
                    text-black/25
                  "
                >
                  0{index + 1}
                </span>
              </a>
            ))}

            <a
              href="#contact"
              onClick={() =>
                setMenuOpen(false)
              }
              className="
                mt-5
                flex
                h-[54px]
                items-center
                justify-between
                rounded-full
                bg-[#315BEF]
                px-5
                text-[11px]
                font-black
                uppercase
                tracking-[0.08em]
                text-white
              "
            >
              Start a project

              <span
                className="
                  flex
                  h-8
                  w-8
                  items-center
                  justify-center
                  rounded-full
                  bg-white
                  text-[#315BEF]
                "
              >
                <ArrowUpRight size={14} />
              </span>
            </a>
          </nav>
        </motion.div>
      )}
    </>
  );
}
