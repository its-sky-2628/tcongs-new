import { ArrowUpRight } from "lucide-react";

import Container from "../components/Container";

import {
  footerNavigation,
  footerServices,
  footerSocials,
} from "../data/footer";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="
        overflow-hidden
        bg-[#0b0b0b]
        text-white
      "
    >
      <Container>
        <div
          className="
            grid
            gap-14
            border-b
            border-white/10
            py-16
            md:py-20
            lg:grid-cols-[1.3fr_.7fr_.7fr_.7fr]
          "
        >
          <div>
            <p
              className="
                footer-section-title
                text-[12px]
                font-bold
                uppercase
                tracking-[0.15em]
                text-white/30
              "
            >
              Tcongs Infotech
            </p>

            <h2
              className="
                mt-5
                max-w-[470px]
                text-[clamp(2.8rem,4.5vw,5rem)]
                font-black
                leading-[0.95]
                tracking-[-0.06em]
              "
            >
              HAVE A PROJECT?
              <br />

              <span className="text-white/25">
                LET'S TALK.
              </span>
            </h2>

            <a
              href="#contact"
              className="
                group
                mt-8
                inline-flex
                items-center
                gap-3
                text-base
                font-bold
                text-[#315BEF]
              "
            >
              Start a project

              <ArrowUpRight
                size={16}
                className="
                  transition-transform
                  duration-300
                  group-hover:rotate-45
                "
              />
            </a>
          </div>

          <div>
            <FooterTitle>
              Navigate
            </FooterTitle>

            <div className="mt-5 flex flex-col gap-3">
              {footerNavigation.map(
                (item) => (
                  <FooterLink
                    key={item.label}
                    href={item.href}
                  >
                    {item.label}
                  </FooterLink>
                )
              )}
            </div>
          </div>

          <div>
            <FooterTitle>
              Services
            </FooterTitle>

            <div className="mt-5 flex flex-col gap-3">
              {footerServices.map(
                (service) => (
                  <a
                    key={service}
                    href="#services"
                    className="
                      text-[15px]
                      leading-6
                      text-white/60
                      transition
                      hover:text-white
                    "
                  >
                    {service}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <FooterTitle>
              Social
            </FooterTitle>

            <div className="mt-5 flex flex-col gap-3">
              {footerSocials.map(
                (social) => (
                  <FooterLink
                    key={social.label}
                    href={social.href}
                  >
                    {social.label}
                  </FooterLink>
                )
              )}
            </div>
          </div>
        </div>

        <div
          className="
            flex
            flex-col
            gap-4
            py-6
            text-[11px]
            font-bold
            uppercase
            tracking-[0.12em]
            text-white/25
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <span>
            © {year} Tcongs Infotech
          </span>

          <span>
            Design × Technology × Growth
          </span>
        </div>
      </Container>


    </footer>
  );
}

function FooterTitle({ children }) {
  return (
    <p
      className="
        footer-section-title
        text-[11px]
        font-bold
        uppercase
        tracking-[0.15em]
        text-white/25
      "
    >
      {children}
    </p>
  );
}

function FooterLink({
  href,
  children,
}) {
  return (
    <a
      href={href}
      className="
        group
        inline-flex
        w-fit
        items-center
        gap-3
        text-[15px]
        leading-6
        text-white/60
        transition
        hover:text-white
      "
    >
      {children}

      <ArrowUpRight
        size={12}
        className="
          opacity-0
          transition-all
          group-hover:rotate-45
          group-hover:opacity-100
        "
      />
    </a>
  );
}
