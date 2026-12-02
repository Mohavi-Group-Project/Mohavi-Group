import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { ArrowRight, ChevronDown, Menu, Search, X } from "lucide-react";
import { businesses, navLinks } from "../data.js";
import { scrollToElement } from "../utils/scrollToElement.js";

const businessOrder = [
  "tech",
  "accounting",
  "property",
  "mining",
  "medical",
  "foundation",
  "codfather",
  "spa",
  "fusionista",
];
const businessMenuItems = businessOrder.map((key) =>
  businesses.find((business) => business.key === key),
);

const linkCls = ({ isActive }) =>
  `relative py-2 text-[14px] leading-[22px] ${isActive ? "font-semibold after:absolute after:left-0 after:right-0 after:-bottom-[5px] after:h-[2px] after:bg-gold" : ""}`;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [businessMenuOpen, setBusinessMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const pendingBusinessKey = useRef(null);
  const headerRef = useRef(null);

  useEffect(() => {
    if (pathname !== "/" || !pendingBusinessKey.current) return;

    const businessKey = pendingBusinessKey.current;
    pendingBusinessKey.current = null;
    requestAnimationFrame(() => {
      const card = document.getElementById(`business-${businessKey}`);
      if (card) scrollToElement(card);
    });
  }, [pathname]);

  useEffect(() => {
    if (!businessMenuOpen) return;

    const closeOnOutsideClick = (event) => {
      if (!headerRef.current?.contains(event.target)) {
        setBusinessMenuOpen(false);
      }
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setBusinessMenuOpen(false);
    };

    document.addEventListener("pointerdown", closeOnOutsideClick);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutsideClick);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [businessMenuOpen]);

  const selectBusiness = (businessKey) => {
    setOpen(false);
    setBusinessMenuOpen(false);

    if (pathname === "/") {
      requestAnimationFrame(() => {
        const card = document.getElementById(`business-${businessKey}`);
        if (card) scrollToElement(card);
      });
      return;
    }

    pendingBusinessKey.current = businessKey;
    navigate("/");
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-20 bg-white shadow-[0_4px_12px_rgba(0,0,0,0.12)]"
    >
      <div className="page relative flex h-[73px] items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3"
          onClick={() => setBusinessMenuOpen(false)}
        >
          <img src="/images/logo.png" alt="" className="h-[66px] w-[66px]" />
          <span className="font-serif text-[21px] uppercase leading-none [text-shadow:0_0_10px_rgba(205,164,91,0.9),0_0_26px_rgba(205,164,91,0.55)]">
            Mohavi Group
          </span>
        </Link>

        <nav
          className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-[38.5px] lg:flex"
          aria-label="Main"
        >
          {navLinks.map((l) =>
            l.to === "/businesses" ? (
              <div key={l.to} className="relative">
                <button
                  type="button"
                  className={`${linkCls({ isActive: businessMenuOpen || pathname === l.to })} inline-flex cursor-pointer items-center gap-1`}
                  aria-expanded={businessMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setBusinessMenuOpen((isOpen) => !isOpen)}
                >
                  {l.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${businessMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {businessMenuOpen && (
                  <ul className="absolute left-1/2 top-full z-30 mt-3 w-[270px] -translate-x-1/2 rounded-[4px] border border-line bg-white py-2 text-left shadow-[0_8px_24px_rgba(0,0,0,0.16)]">
                    {businessMenuItems.map((business) => (
                      <li key={business.key}>
                        <button
                          type="button"
                          className="w-full cursor-pointer px-4 py-2.5 text-left text-[14px] text-ink transition-colors hover:bg-mist hover:text-deep focus-visible:bg-mist"
                          onClick={() => selectBusiness(business.key)}
                        >
                          {business.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end
                className={linkCls}
                onClick={() => {
                  setBusinessMenuOpen(false);
                  setOpen(false);
                }}
              >
                {l.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-[37px] lg:flex">
          <Link
            to="/contact"
            className="btn h-[42px] w-[151px] justify-center gap-[2px] text-[15px]!"
          >
            Get in Touch <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </div>

        <button
          className="lg:hidden"
          aria-label="Toggle menu"
          onClick={() => {
            setOpen(!open);
            setBusinessMenuOpen(false);
          }}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav
          className="page flex flex-col gap-4 pb-6 lg:hidden"
          aria-label="Mobile"
        >
          {navLinks.map((l) =>
            l.to === "/businesses" ? (
              <div key={l.to}>
                <button
                  type="button"
                  className={`${linkCls({ isActive: businessMenuOpen || pathname === l.to })} inline-flex cursor-pointer items-center gap-1`}
                  aria-expanded={businessMenuOpen}
                  aria-haspopup="true"
                  onClick={() => setBusinessMenuOpen((isOpen) => !isOpen)}
                >
                  {l.label}
                  <ChevronDown
                    size={14}
                    className={`transition-transform duration-200 ${businessMenuOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {businessMenuOpen && (
                  <ul className="mt-3 border-l-2 border-gold pl-3">
                    {businessMenuItems.map((business) => (
                      <li key={business.key}>
                        <button
                          type="button"
                          className="w-full cursor-pointer py-2 text-left text-[14px] text-ink transition-colors hover:text-deep focus-visible:text-deep"
                          onClick={() => selectBusiness(business.key)}
                        >
                          {business.name}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ) : (
              <NavLink
                key={l.to}
                to={l.to}
                end
                className={linkCls}
                onClick={() => {
                  setBusinessMenuOpen(false);
                  setOpen(false);
                }}
              >
                {l.label}
              </NavLink>
            ),
          )}
          <Link
            to="/contact"
            className="btn mt-2 h-[44px] w-full justify-center gap-[2px] text-[15px]!"
          >
            Get in Touch <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </nav>
      )}
    </header>
  );
}
