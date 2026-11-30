// from lucide-react library
import { Link } from "react-router-dom";
import { ArrowRight, CircleArrowRight } from "lucide-react";

//card varients
const cfg = {
  circle: {
    pt: 8,
    logo: "h-[76px] w-[76px] rounded-full",
    titleMt: 4,
    titleLh: 20,
    blurbMt: 8.5,
  },
  fus: {
    pt: 18,
    logo: "h-[55px] w-[78.5px]",
    titleMt: 12,
    titleLh: 17,
    blurbMt: 0,
  },
  brand: {
    pt: 11.5,
    logo: "h-[70px] w-[90px]",
    titleMt: 9,
    titleLh: 17,
    blurbMt: 10,
  },
};

//if card key is fusionista (plain & would work too)
const titles = {
  fusionista: (
    <>
      Fusionista
      <br />
      Restaurant &amp; Spa
    </>
  ),
};

//fixed card heights per business
const heights = {
  tech: 203,
  accounting: 203,
  property: 203,
  mining: 212.5,
  medical: 212.5,
  fusionista: 212.5,
  codfather: 207,
  spa: 207,
  foundation: 207,
};

const darkenedCards = new Set([
  "codfather",
  "foundation",
  "fusionista",
  "property",
  "accounting",
  "medical",
  "mining",
]);

//
export default function BusinessCard({ b }) {
  //b is a prop
  const c = cfg[b.variant];
  const hasSite = b.href && b.href !== "#";
  return (
    <li
      id={`business-${b.key}`}
      className="scroll-mt-[90px] flex flex-col items-center bg-cover bg-center px-[26px] text-center text-white rounded-[4px] shadow-[0_0_0_1px_rgba(10,30,42,.75),0_1px_3px_rgba(0,0,0,.3)]"
      style={{
        height: heights[b.key],
        paddingTop: c.pt,
        backgroundImage: `${darkenedCards.has(b.key) ? "linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), " : ""}url('/images/card-${b.key}.jpg')`,
      }}
    >
      <img
        src={`/images/logo-${b.key}.png`}
        alt=""
        className={`${c.logo} object-contain`}
      />
      <h3
        className="!font-sans text-[17px] font-semibold uppercase"
        style={{ marginTop: c.titleMt, lineHeight: `${c.titleLh}px` }}
      >
        {titles[b.key] || b.name}
      </h3>
      <p
        className="text-[13.5px]"
        style={{ marginTop: c.blurbMt, lineHeight: "14.5px" }}
      >
        {b.blurb.map((l) => (
          <span key={l} className="block">
            {l}
          </span>
        ))}
      </p>
      {hasSite ? (
        <a
          href={b.href}
          target="_blank"
          rel="noopener noreferrer"
          className="btn mt-auto mb-[13px] h-[39px] w-[180px] px-[24px] !text-[16px]"
        >
          Visit Website <ArrowRight size={20} strokeWidth={1.5} />
        </a>
      ) : (
        <Link
          to="/contact"
          aria-label={`Enquire about ${b.name}`}
          className="mt-[6.5px] text-[#E0B56C] transition hover:text-white"
        >
          <CircleArrowRight size={26} strokeWidth={1.2} />
        </Link>
      )}
    </li>
  );
}
