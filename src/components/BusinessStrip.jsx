//t changes the URL without a full page reload, unlike a plain <a>
import { Link } from "react-router-dom";
//The arrow icon used on the "Explore Our Businesses" button.
import { ArrowRight } from "lucide-react";
//Imports the data array of all businesses
import { businesses } from "../data.js";

const breaks = {
  accounting: (
    <>
      Mohavi Accounting
      <br />
      Practice
    </>
  ),
  fusionista: (
    <>
      Fusionista
      <br />
      Restaurant &amp; Spa
    </>
  ),
  codfather: (
    <>
      The Codfather
      <br />@ Mohavi
    </>
  ),
};

export default function BusinessStrip({ heading, text }) {
  return (
    <section className="bg-mist">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 pb-[13.5px] pt-10 xl:grid-cols-[670px_1fr] xl:gap-0 xl:pl-[66px] xl:pr-0">
        <div className="min-w-0">
          <p className="eyebrow">Our Businesses</p>
          <h2 className="mt-[13px] text-[34px] leading-[40.5px]">{heading}</h2>
          <p className="mt-[14px] max-w-[520px] text-[16px] leading-[23px]">
            {text}
          </p>
          <Link
            to="/businesses"
            className="btn mt-[15px] h-[44px] w-[246px] px-[22px]"
          >
            Explore Our Businesses <ArrowRight size={20} strokeWidth={1.5} />
          </Link>
        </div>
        <ul className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 xl:mt-[13.5px] xl:grid-cols-3 xl:justify-start">
          {businesses.map((b) => (
            <li
              key={b.key}
              className="min-w-0 w-full border-l-[3px] border-gold pl-3 text-[15.2px] leading-[22px]"
            >
              <span className="block w-full max-w-[200px]">
                {breaks[b.key] || b.name}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
