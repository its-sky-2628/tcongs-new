import {
  useEffect,
  useMemo,
  useState,
} from "react";

import { Menu } from "lucide-react";

import Container from "./Container";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";

import useActiveSection from "../hooks/useActiveSection";

import {
  navigation,
} from "../data/navigation";

export default function Navbar() {
  const [scrolled, setScrolled] =
    useState(false);

  const [menuOpen, setMenuOpen] =
    useState(false);

  const sectionIds = useMemo(
    () =>
      navigation.map((item) =>
        item.href.replace("#", "")
      ),
    []
  );

  const activeSection =
    useActiveSection(sectionIds);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(
        window.scrollY > 30
      );
    };

    handleScroll();

    window.addEventListener(
      "scroll",
      handleScroll,
      { passive: true }
    );

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  return (
    <>
      <header
        className={`
          fixed
          left-0
          top-0
          z-[1000]
          w-full
          transition-all
          duration-500
          ${
            scrolled
              ? "border-b border-black/10 bg-[#f3f0e9]/90 backdrop-blur-xl"
              : "bg-transparent"
          }
        `}
      >
        <Container>
          <div
            className={`
              flex
              items-center
              justify-between
              transition-all
              duration-500
              ${
                scrolled
                  ? "h-[76px]"
                  : "h-[96px]"
              }
            `}
          >
            <Logo />

            <nav
              className="
                hidden
                items-center
                gap-9
                lg:flex
              "
            >
              {navigation.map(
                (item) => {
                  const id =
                    item.href.replace(
                      "#",
                      ""
                    );

                  const active =
                    activeSection === id;

                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      className={`
                        group
                        relative
                        text-[12px]
                        font-bold
                        uppercase
                        tracking-[0.08em]
                        transition
                        ${
                          active
                            ? "text-black"
                            : "text-black/45 hover:text-black"
                        }
                      `}
                    >
                      {item.label}

                      <span
                        className={`
                          absolute
                          -bottom-2
                          left-0
                          h-px
                          w-full
                          bg-black
                          transition-transform
                          duration-300
                          ${
                            active
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }
                        `}
                      />
                    </a>
                  );
                }
              )}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                className="
                  hidden
                  items-center
                  rounded-full
                  bg-[#111111]
                  px-6
                  py-3
                  text-[11px]
                  font-black
                  uppercase
                  tracking-[0.09em]
                  text-white
                  transition-all
                  duration-300
                  hover:bg-[#2563EB]
                  hover:text-black
                  md:inline-flex
                "
              >
                Start a project
              </a>

              <button
                type="button"
                onClick={() =>
                  setMenuOpen(true)
                }
                aria-label="Open menu"
                className="
                  flex h-11 w-11
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-black/10
                  lg:hidden
                "
              >
                <Menu size={19} />
              </button>
            </div>
          </div>
        </Container>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() =>
          setMenuOpen(false)
        }
      />
    </>
  );
}
